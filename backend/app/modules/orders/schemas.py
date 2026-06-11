from typing import Any, Literal

from pydantic import Field

from app.modules.generations.schemas import GenerateRequest
from app.modules.tenants.schemas import CamelModel, ProductType

OrderPaymentStatus = Literal["free", "pending_payment", "paid", "failed", "refunded", "manual"]
OrderGenerationStatus = Literal["pending", "generating", "completed", "failed"]
OrderDeliveryStatus = Literal["not_started", "ready", "delivered", "failed"]
CreatorOrderStatus = Literal["new", "in_progress", "completed", "failed"]
OrderPeriod = Literal["today", "7d", "30d", "90d"]
OrderSource = Literal["miniapp", "creator-panel", "backend"]


class CreatorOrderClient(CamelModel):
    name: str | None = None
    email: str | None = None
    phone: str | None = None
    telegram_username: str | None = Field(default=None, alias="telegramUsername")


class CreatorOrderReport(CamelModel):
    generation_id: str = Field(alias="generationId")
    report_id: str | None = Field(default=None, alias="reportId")
    product_type: str = Field(alias="productType")
    title: str | None = None
    generated_at: str | None = Field(default=None, alias="generatedAt")


class CreatorOrderRecord(CamelModel):
    id: str
    tenant_id: str = Field(alias="tenantId")
    product_type: ProductType = Field(alias="productType")
    status: CreatorOrderStatus
    payment_status: OrderPaymentStatus = Field(alias="paymentStatus")
    generation_status: OrderGenerationStatus = Field(alias="generationStatus")
    delivery_status: OrderDeliveryStatus = Field(alias="deliveryStatus")
    client: CreatorOrderClient
    report: CreatorOrderReport
    amount: int
    currency: str
    source: OrderSource
    created_at: str = Field(alias="createdAt")
    updated_at: str = Field(alias="updatedAt")
    checkout_payload: dict[str, Any] | None = Field(default=None, alias="checkoutPayload")


class CreatorOrdersListResponse(CamelModel):
    items: list[CreatorOrderRecord]
    total: int


class CreatorOrderDetailResponse(CamelModel):
    order: CreatorOrderRecord


class CreatorReportRecord(CamelModel):
    report_id: str = Field(alias="reportId")
    order_id: str = Field(alias="orderId")
    tenant_id: str = Field(alias="tenantId")
    generation_id: str = Field(alias="generationId")
    product_type: ProductType = Field(alias="productType")
    title: str | None = None
    client_name: str | None = Field(default=None, alias="clientName")
    generated_at: str | None = Field(default=None, alias="generatedAt")
    payment_status: OrderPaymentStatus = Field(alias="paymentStatus")
    delivery_status: OrderDeliveryStatus = Field(alias="deliveryStatus")


class CreatorReportsListResponse(CamelModel):
    items: list[CreatorReportRecord]
    total: int


class CreatorReportDetailResponse(CamelModel):
    report: CreatorReportRecord
    order: CreatorOrderRecord
