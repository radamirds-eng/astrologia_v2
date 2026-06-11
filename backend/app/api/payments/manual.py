from fastapi import APIRouter

from app.modules.payments import complete_manual_payment, create_manual_payment
from app.modules.payments.schemas import (
    CompleteManualPaymentRequest,
    CreateManualPaymentRequest,
    PaymentResponse,
)

router = APIRouter(tags=["payments-manual"])


@router.post(
    "/api/payments/manual/create",
    response_model=PaymentResponse,
    response_model_by_alias=True,
)
def manual_payment_create(payload: CreateManualPaymentRequest) -> PaymentResponse:
    return create_manual_payment(payload.order_id)


@router.post(
    "/api/payments/manual/complete",
    response_model=PaymentResponse,
    response_model_by_alias=True,
)
def manual_payment_complete(payload: CompleteManualPaymentRequest) -> PaymentResponse:
    return complete_manual_payment(payload.payment_id)
