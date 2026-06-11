from typing import Any, Literal

from pydantic import Field

from app.modules.tenants.schemas import CamelModel

PaymentProvider = Literal["manual_mock", "robokassa"]
PaymentRecordStatus = Literal["pending", "paid", "failed", "cancelled"]


class PaymentRecord(CamelModel):
    id: str
    tenant_id: str = Field(alias="tenantId")
    order_id: str = Field(alias="orderId")
    amount: int
    currency: str
    provider: PaymentProvider
    status: PaymentRecordStatus
    platform_fee: int = Field(alias="platformFee")
    creator_share: int = Field(alias="creatorShare")
    created_at: str = Field(alias="createdAt")
    paid_at: str | None = Field(default=None, alias="paidAt")
    provider_invoice_id: int | None = Field(default=None, alias="providerInvoiceId")
    payment_url: str | None = Field(default=None, alias="paymentUrl")
    provider_payload: dict[str, Any] | None = Field(default=None, alias="providerPayload")
    provider_status: str | None = Field(default=None, alias="providerStatus")


class CreateManualPaymentRequest(CamelModel):
    order_id: str = Field(alias="orderId")


class CompleteManualPaymentRequest(CamelModel):
    payment_id: str = Field(alias="paymentId")


class PaymentResponse(CamelModel):
    payment: PaymentRecord


class CreateRobokassaPaymentRequest(CamelModel):
    order_id: str = Field(alias="orderId")


class CreateRobokassaPaymentResponse(CamelModel):
    payment_id: str = Field(alias="paymentId")
    order_id: str = Field(alias="orderId")
    provider: Literal["robokassa"] = "robokassa"
    payment_url: str = Field(alias="paymentUrl")
    method: Literal["GET"] = "GET"
    inv_id: int = Field(alias="invId")
    expires_at: str | None = Field(default=None, alias="expiresAt")


class RobokassaCallbackResponse(CamelModel):
    ok: bool
    inv_id: str = Field(alias="invId")
