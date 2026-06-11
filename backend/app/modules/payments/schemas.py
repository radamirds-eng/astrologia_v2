from typing import Literal

from pydantic import Field

from app.modules.tenants.schemas import CamelModel

PaymentProvider = Literal["manual_mock"]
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


class CreateManualPaymentRequest(CamelModel):
    order_id: str = Field(alias="orderId")


class CompleteManualPaymentRequest(CamelModel):
    payment_id: str = Field(alias="paymentId")


class PaymentResponse(CamelModel):
    payment: PaymentRecord
