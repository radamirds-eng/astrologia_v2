from fastapi import APIRouter

from app.modules.checkout import (
    CheckoutCreateRequest,
    CheckoutCreateResponse,
    CheckoutGenerateResponse,
    CheckoutStatusResponse,
    create_checkout,
    generate_checkout_report,
    get_checkout_status,
)

router = APIRouter(tags=["checkout"])


@router.post("/api/checkout/create", response_model=CheckoutCreateResponse, response_model_by_alias=True)
def checkout_create(payload: CheckoutCreateRequest) -> CheckoutCreateResponse:
    return create_checkout(payload)


@router.get(
    "/api/checkout/{order_id}/status",
    response_model=CheckoutStatusResponse,
    response_model_by_alias=True,
)
def checkout_status(order_id: str) -> CheckoutStatusResponse:
    return get_checkout_status(order_id)


@router.post(
    "/api/checkout/{order_id}/generate",
    response_model=CheckoutGenerateResponse,
)
def checkout_generate(order_id: str) -> CheckoutGenerateResponse:
    return generate_checkout_report(order_id)
