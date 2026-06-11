from __future__ import annotations

from datetime import UTC, datetime
from typing import Any
from uuid import uuid4

from app.core.config import settings
from app.core.errors import AppError
from app.modules.orders.store import OrdersStore
from app.modules.payments.providers.robokassa import (
    build_payment_signature_base,
    build_robokassa_payment_url,
    build_robokassa_signature,
    format_out_sum,
    verify_robokassa_result_signature,
)
from app.modules.payments.schemas import (
    CreateRobokassaPaymentResponse,
    PaymentRecord,
    PaymentResponse,
)
from app.modules.payments.store import PaymentsStore

MANUAL_PROVIDER = "manual_mock"
ROBOKASSA_PROVIDER = "robokassa"


def _get_payments_store(store: PaymentsStore | None = None) -> PaymentsStore:
    return store or PaymentsStore()


def _get_orders_store(store: OrdersStore | None = None) -> OrdersStore:
    return store or OrdersStore()


def _timestamp() -> str:
    return datetime.now(tz=UTC).isoformat().replace("+00:00", "Z")


def _calculate_fees(amount: int) -> tuple[int, int]:
    platform_fee = round(amount * settings.platform_fee_rate)
    creator_share = amount - platform_fee
    return platform_fee, creator_share


def _find_pending_payment_for_order(order_id: str, store: PaymentsStore) -> dict | None:
    for payment in store.list_all():
        if payment.get("orderId") == order_id and payment.get("status") == "pending":
            return payment
    return None


def _find_pending_robokassa_payment_for_order(order_id: str, store: PaymentsStore) -> dict | None:
    for payment in store.list_all():
        if (
            payment.get("orderId") == order_id
            and payment.get("provider") == ROBOKASSA_PROVIDER
            and payment.get("status") == "pending"
        ):
            return payment
    return None


def _allocate_robokassa_inv_id(store: PaymentsStore) -> int:
    max_inv_id = 0
    for payment in store.list_all():
        inv_id = payment.get("providerInvoiceId")
        if isinstance(inv_id, int) and inv_id > max_inv_id:
            max_inv_id = inv_id
    if max_inv_id > 0:
        return max_inv_id + 1
    return int(datetime.now(tz=UTC).timestamp())


def _build_shp_params(*, order_id: str, payment_id: str, tenant_id: str) -> dict[str, str]:
    return {
        "Shp_orderId": order_id,
        "Shp_paymentId": payment_id,
        "Shp_tenantId": tenant_id,
    }


def _extract_shp_params(fields: dict[str, Any]) -> dict[str, str]:
    shp: dict[str, str] = {}
    for key, value in fields.items():
        if not key.startswith("Shp_"):
            continue
        if value is None:
            continue
        shp[key] = str(value)
    return shp


def _validate_paid_order(order_id: str, *, orders_store: OrdersStore) -> dict:
    order = orders_store.get(order_id)
    payment_status = order.get("paymentStatus")
    if payment_status == "free":
        raise AppError(
            "PAYMENT_NOT_ALLOWED",
            "Payment cannot be created for free orders",
            400,
        )
    if payment_status == "paid":
        raise AppError(
            "PAYMENT_ALREADY_COMPLETED",
            "Order is already paid",
            400,
        )
    amount = int(order.get("amount") or 0)
    if amount <= 0:
        raise AppError("INVALID_ORDER_AMOUNT", "Order amount must be greater than zero", 400)
    return order


def finalize_paid_payment(
    payment_data: dict,
    *,
    paid_at: str | None = None,
    provider_status: str | None = None,
    provider_payload: dict[str, Any] | None = None,
    payments_store: PaymentsStore | None = None,
    orders_store: OrdersStore | None = None,
) -> PaymentRecord:
    if payment_data.get("status") == "paid":
        return PaymentRecord.model_validate(payment_data)

    if payment_data.get("status") != "pending":
        raise AppError("PAYMENT_NOT_COMPLETABLE", "Payment cannot be completed", 400)

    order_id = str(payment_data.get("orderId"))
    amount = int(payment_data.get("amount") or 0)
    platform_fee = int(payment_data.get("platformFee") or 0)
    creator_share = int(payment_data.get("creatorShare") or 0)
    currency = str(payment_data.get("currency") or "RUB")
    tenant_id = str(payment_data.get("tenantId") or settings.default_tenant_id)
    payment_id = str(payment_data.get("id"))
    completed_at = paid_at or _timestamp()

    payment_data["status"] = "paid"
    payment_data["paidAt"] = completed_at
    if provider_status is not None:
        payment_data["providerStatus"] = provider_status
    if provider_payload is not None:
        payment_data["providerPayload"] = provider_payload

    payments = _get_payments_store(payments_store)
    payments.save(payment_data)

    from app.modules.finance.service import append_payment_ledger_entries
    from app.modules.orders.service import update_order_payment_status

    update_order_payment_status(order_id, "paid", store=orders_store)
    append_payment_ledger_entries(
        tenant_id=tenant_id,
        order_id=order_id,
        payment_id=payment_id,
        amount=amount,
        platform_fee=platform_fee,
        creator_share=creator_share,
        currency=currency,
        created_at=completed_at,
    )

    return PaymentRecord.model_validate(payment_data)


def create_manual_payment(
    order_id: str,
    *,
    payments_store: PaymentsStore | None = None,
    orders_store: OrdersStore | None = None,
) -> PaymentResponse:
    orders = _get_orders_store(orders_store)
    payments = _get_payments_store(payments_store)

    order = _validate_paid_order(order_id, orders_store=orders)

    existing = _find_pending_payment_for_order(order_id, payments)
    if existing is not None:
        raise AppError(
            "PAYMENT_ALREADY_PENDING",
            "A pending payment already exists for this order",
            409,
        )

    amount = int(order.get("amount") or 0)
    platform_fee, creator_share = _calculate_fees(amount)
    now = _timestamp()
    payment = PaymentRecord(
        id=f"pay-{uuid4().hex[:8]}",
        tenant_id=order.get("tenantId") or settings.default_tenant_id,
        order_id=order_id,
        amount=amount,
        currency=str(order.get("currency") or "RUB"),
        provider=MANUAL_PROVIDER,
        status="pending",
        platform_fee=platform_fee,
        creator_share=creator_share,
        created_at=now,
    )

    payments.save(payment.model_dump(by_alias=True))
    return PaymentResponse(payment=payment)


def complete_manual_payment(
    payment_id: str,
    *,
    payments_store: PaymentsStore | None = None,
    orders_store: OrdersStore | None = None,
) -> PaymentResponse:
    payments = _get_payments_store(payments_store)
    payment_data = payments.get(payment_id)

    if payment_data.get("status") == "paid":
        raise AppError("PAYMENT_ALREADY_COMPLETED", "Payment is already completed", 400)

    payment = finalize_paid_payment(
        payment_data,
        payments_store=payments,
        orders_store=orders_store,
    )
    return PaymentResponse(payment=payment)


def create_robokassa_payment(
    order_id: str,
    *,
    payments_store: PaymentsStore | None = None,
    orders_store: OrdersStore | None = None,
) -> CreateRobokassaPaymentResponse:
    settings.require_robokassa_config()

    orders = _get_orders_store(orders_store)
    payments = _get_payments_store(payments_store)
    order = _validate_paid_order(order_id, orders_store=orders)

    existing = _find_pending_robokassa_payment_for_order(order_id, payments)
    if existing is not None and existing.get("paymentUrl"):
        return CreateRobokassaPaymentResponse(
            payment_id=str(existing["id"]),
            order_id=order_id,
            payment_url=str(existing["paymentUrl"]),
            inv_id=int(existing["providerInvoiceId"]),
        )

    pending_other = _find_pending_payment_for_order(order_id, payments)
    if pending_other is not None and pending_other.get("provider") != ROBOKASSA_PROVIDER:
        raise AppError(
            "PAYMENT_ALREADY_PENDING",
            "A pending payment already exists for this order",
            409,
        )

    amount = int(order.get("amount") or 0)
    platform_fee, creator_share = _calculate_fees(amount)
    tenant_id = str(order.get("tenantId") or settings.default_tenant_id)
    payment_id = f"pay-{uuid4().hex[:8]}"
    inv_id = _allocate_robokassa_inv_id(payments)
    out_sum = format_out_sum(amount)
    shp_params = _build_shp_params(order_id=order_id, payment_id=payment_id, tenant_id=tenant_id)
    signature_base = build_payment_signature_base(
        merchant_login=settings.robokassa_merchant_login,
        out_sum=out_sum,
        inv_id=inv_id,
        password1=settings.robokassa_password1,
        shp_params=shp_params,
    )
    signature_value = build_robokassa_signature(signature_base, settings.robokassa_hash_algorithm)
    payment_url = build_robokassa_payment_url(
        payment_url=settings.robokassa_payment_url,
        merchant_login=settings.robokassa_merchant_login,
        out_sum=out_sum,
        inv_id=inv_id,
        description=f"Order {order_id}",
        signature_value=signature_value,
        culture=settings.robokassa_default_culture,
        test_mode=settings.robokassa_test_mode,
        shp_params=shp_params,
        success_url=settings.robokassa_success_url or None,
        fail_url=settings.robokassa_fail_url or None,
    )

    now = _timestamp()
    payment = PaymentRecord(
        id=payment_id,
        tenant_id=tenant_id,
        order_id=order_id,
        amount=amount,
        currency=str(order.get("currency") or "RUB"),
        provider=ROBOKASSA_PROVIDER,
        status="pending",
        platform_fee=platform_fee,
        creator_share=creator_share,
        created_at=now,
        provider_invoice_id=inv_id,
        payment_url=payment_url,
        provider_status="pending",
    )
    payments.save(payment.model_dump(by_alias=True))

    return CreateRobokassaPaymentResponse(
        payment_id=payment_id,
        order_id=order_id,
        payment_url=payment_url,
        inv_id=inv_id,
    )


def _find_robokassa_payment(
    *,
    payment_id: str | None,
    inv_id: int | None,
    store: PaymentsStore,
) -> dict:
    if payment_id:
        payment = store.get(payment_id)
        if payment.get("provider") == ROBOKASSA_PROVIDER:
            return payment
        raise AppError("PAYMENT_NOT_FOUND", "Robokassa payment not found", 404)

    if inv_id is not None:
        for payment in store.list_all():
            if payment.get("provider") == ROBOKASSA_PROVIDER and payment.get("providerInvoiceId") == inv_id:
                return payment

    raise AppError("PAYMENT_NOT_FOUND", "Robokassa payment not found", 404)


def process_robokassa_result(fields: dict[str, Any]) -> str:
    settings.require_robokassa_config()

    out_sum_raw = fields.get("OutSum")
    inv_id_raw = fields.get("InvId")
    signature_value = fields.get("SignatureValue")

    if out_sum_raw is None or inv_id_raw is None or not signature_value:
        raise AppError("ROBOKASSA_INVALID_CALLBACK", "Missing required Robokassa callback fields", 400)

    try:
        inv_id = int(inv_id_raw)
    except (TypeError, ValueError) as exc:
        raise AppError("ROBOKASSA_INVALID_CALLBACK", "InvId must be numeric", 400) from exc

    out_sum = str(out_sum_raw)
    shp_params = _extract_shp_params(fields)
    payment_id = shp_params.get("Shp_paymentId")

    if not verify_robokassa_result_signature(
        out_sum=out_sum,
        inv_id=inv_id,
        signature_value=str(signature_value),
        password2=settings.robokassa_password2,
        shp_params=shp_params,
        algorithm=settings.robokassa_hash_algorithm,
    ):
        raise AppError("ROBOKASSA_INVALID_SIGNATURE", "Robokassa callback signature is invalid", 400)

    payments = _get_payments_store()
    payment_data = _find_robokassa_payment(payment_id=payment_id, inv_id=inv_id, store=payments)

    expected_out_sum = format_out_sum(int(payment_data.get("amount") or 0))
    if out_sum != expected_out_sum:
        raise AppError("ROBOKASSA_AMOUNT_MISMATCH", "Robokassa callback amount does not match payment", 400)

    order_id = str(payment_data.get("orderId"))
    if shp_params.get("Shp_orderId") and shp_params["Shp_orderId"] != order_id:
        raise AppError("ROBOKASSA_ORDER_MISMATCH", "Robokassa callback order id does not match payment", 400)

    if payment_data.get("status") == "paid":
        return f"OK{inv_id}"

    safe_payload = {
        key: str(value)
        for key, value in fields.items()
        if key in {"PaymentMethod", "IncCurrLabel", "EMail", "Fee"}
        and value is not None
    }

    finalize_paid_payment(
        payment_data,
        provider_status="paid",
        provider_payload=safe_payload or None,
    )
    return f"OK{inv_id}"
