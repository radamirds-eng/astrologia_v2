from __future__ import annotations

from app.core.config import settings
from app.core.errors import AppError
from app.modules.checkout.schemas import (
    CheckoutCreateRequest,
    CheckoutCreateResponse,
    CheckoutGenerateResponse,
    CheckoutStatusResponse,
)
from app.modules.generations.schemas import GenerateRequest, GenerationRecord
from app.modules.generations.service import generate_product, get_generation
from app.modules.orders.schemas import CreatorOrderRecord
from app.modules.orders.service import (
    can_generate_for_order,
    complete_checkout_order_generation,
    create_checkout_order,
    delete_order,
    get_checkout_order,
)
from app.modules.payments.service import create_robokassa_payment
from app.modules.storage import GenerationStore


def _ensure_robokassa_available() -> None:
    try:
        settings.require_robokassa_config()
    except AppError as exc:
        if exc.error_code in {"ROBOKASSA_DISABLED", "ROBOKASSA_NOT_CONFIGURED"}:
            raise AppError(
                "CHECKOUT_PROVIDER_UNAVAILABLE",
                "Checkout payment provider is unavailable",
                503,
            ) from exc
        raise


def _resolve_generation_id(order: CreatorOrderRecord) -> str | None:
    generation_id = order.report.generation_id
    if generation_id.startswith("checkout-pending-"):
        return None
    return generation_id


def create_checkout(payload: CheckoutCreateRequest) -> CheckoutCreateResponse:
    if payload.product_type == "free":
        raise AppError("CHECKOUT_FREE_PRODUCT", "Checkout is not available for free products", 400)

    _ensure_robokassa_available()

    order = create_checkout_order(payload)
    try:
        payment = create_robokassa_payment(order.id)
    except Exception:
        delete_order(order.id)
        raise

    return CheckoutCreateResponse(
        order_id=order.id,
        payment_id=payment.payment_id,
        payment_url=payment.payment_url,
        product_type=order.product_type,
    )


def get_checkout_status(order_id: str) -> CheckoutStatusResponse:
    order = get_checkout_order(order_id)
    generation_id = _resolve_generation_id(order)
    return CheckoutStatusResponse(
        order_id=order.id,
        payment_status=order.payment_status,
        generation_status=order.generation_status,
        can_generate=can_generate_for_order(order),
        generation_id=generation_id,
    )


def _build_generate_response(order_id: str, generation_id: str, store: GenerationStore | None = None) -> CheckoutGenerateResponse:
    record = get_generation(generation_id, store=store)
    return CheckoutGenerateResponse(
        order_id=order_id,
        generation_id=record.id,
        status=record.status,
        product_type=record.product_type,
        user_data=record.user_data,
        astro_data=record.astro_data,
        generated_text=record.generated_text or "",
        pdf_template_key=record.pdf_template_key or "",
    )


def generate_checkout_report(order_id: str) -> CheckoutGenerateResponse:
    order = get_checkout_order(order_id)

    if order.generation_status == "completed":
        generation_id = _resolve_generation_id(order)
        if generation_id is None:
            raise AppError("CHECKOUT_GENERATION_INCOMPLETE", "Checkout order has no linked generation", 500)
        return _build_generate_response(order_id, generation_id)

    if not can_generate_for_order(order):
        raise AppError("CHECKOUT_PAYMENT_REQUIRED", "Order must be paid before generation", 402)

    payload = GenerateRequest.model_validate(order.checkout_payload)
    response = generate_product(payload, create_order=False)
    record = GenerationRecord.model_validate(
        {
            **get_generation(response.generation_id).model_dump(),
        }
    )
    complete_checkout_order_generation(order_id, record)
    return CheckoutGenerateResponse(
        order_id=order_id,
        generation_id=response.generation_id,
        status=response.status,
        product_type=response.product_type,
        user_data=response.user_data,
        astro_data=response.astro_data,
        generated_text=response.generated_text,
        pdf_template_key=response.pdf_template_key,
    )
