from __future__ import annotations

from datetime import UTC, datetime
from uuid import uuid4

from app.core.config import settings
from app.core.errors import AppError
from app.modules.orders.store import OrdersStore
from app.modules.payments.schemas import PaymentRecord, PaymentResponse
from app.modules.payments.store import PaymentsStore

MANUAL_PROVIDER = "manual_mock"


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


def create_manual_payment(
    order_id: str,
    *,
    payments_store: PaymentsStore | None = None,
    orders_store: OrdersStore | None = None,
) -> PaymentResponse:
    orders = _get_orders_store(orders_store)
    payments = _get_payments_store(payments_store)

    order = orders.get(order_id)
    payment_status = order.get("paymentStatus")
    if payment_status == "free":
        raise AppError(
            "PAYMENT_NOT_ALLOWED",
            "Manual payment cannot be created for free orders",
            400,
        )
    if payment_status == "paid":
        raise AppError(
            "PAYMENT_ALREADY_COMPLETED",
            "Order is already paid",
            400,
        )

    existing = _find_pending_payment_for_order(order_id, payments)
    if existing is not None:
        raise AppError(
            "PAYMENT_ALREADY_PENDING",
            "A pending payment already exists for this order",
            409,
        )

    amount = int(order.get("amount") or 0)
    if amount <= 0:
        raise AppError("INVALID_ORDER_AMOUNT", "Order amount must be greater than zero", 400)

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
    if payment_data.get("status") != "pending":
        raise AppError("PAYMENT_NOT_COMPLETABLE", "Payment cannot be completed", 400)

    order_id = str(payment_data.get("orderId"))
    amount = int(payment_data.get("amount") or 0)
    platform_fee = int(payment_data.get("platformFee") or 0)
    creator_share = int(payment_data.get("creatorShare") or 0)
    currency = str(payment_data.get("currency") or "RUB")
    tenant_id = str(payment_data.get("tenantId") or settings.default_tenant_id)
    paid_at = _timestamp()

    payment_data["status"] = "paid"
    payment_data["paidAt"] = paid_at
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
        created_at=paid_at,
    )

    return PaymentResponse(payment=PaymentRecord.model_validate(payment_data))
