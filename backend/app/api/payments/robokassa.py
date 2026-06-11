from fastapi import APIRouter, Request
from fastapi.responses import PlainTextResponse

from app.core.errors import AppError
from app.modules.payments import create_robokassa_payment, process_robokassa_result
from app.modules.payments.schemas import (
    CreateRobokassaPaymentRequest,
    CreateRobokassaPaymentResponse,
)

router = APIRouter(tags=["payments-robokassa"])


@router.post(
    "/api/payments/robokassa/create",
    response_model=CreateRobokassaPaymentResponse,
    response_model_by_alias=True,
)
def robokassa_payment_create(payload: CreateRobokassaPaymentRequest) -> CreateRobokassaPaymentResponse:
    return create_robokassa_payment(payload.order_id)


@router.post("/api/payments/robokassa/result")
async def robokassa_payment_result(request: Request) -> PlainTextResponse:
    if request.headers.get("content-type", "").startswith("application/x-www-form-urlencoded"):
        form = await request.form()
        fields = {key: form.get(key) for key in form.keys()}
    else:
        try:
            body = await request.json()
        except Exception as exc:
            raise AppError("ROBOKASSA_INVALID_CALLBACK", "Invalid Robokassa callback payload", 400) from exc
        fields = body if isinstance(body, dict) else {}

    response_text = process_robokassa_result(fields)
    return PlainTextResponse(content=response_text)


@router.get("/api/payments/robokassa/success")
def robokassa_payment_success() -> dict[str, str]:
    return {"status": "success_redirect_received"}


@router.get("/api/payments/robokassa/fail")
def robokassa_payment_fail() -> dict[str, str]:
    return {"status": "fail_redirect_received"}
