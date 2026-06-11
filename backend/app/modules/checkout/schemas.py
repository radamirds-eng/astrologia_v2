from pydantic import Field

from app.modules.generations.schemas import GenerateRequest, GenerateResponse
from app.modules.orders.schemas import OrderGenerationStatus, OrderPaymentStatus
from app.modules.tenants.schemas import CamelModel, ProductType


class CheckoutCreateRequest(GenerateRequest):
    pass


class CheckoutCreateResponse(CamelModel):
    order_id: str = Field(alias="orderId")
    payment_id: str = Field(alias="paymentId")
    payment_url: str = Field(alias="paymentUrl")
    product_type: ProductType = Field(alias="productType")
    provider: str = "robokassa"


class CheckoutStatusResponse(CamelModel):
    order_id: str = Field(alias="orderId")
    payment_status: OrderPaymentStatus = Field(alias="paymentStatus")
    generation_status: OrderGenerationStatus = Field(alias="generationStatus")
    can_generate: bool = Field(alias="canGenerate")
    generation_id: str | None = Field(default=None, alias="generationId")


class CheckoutGenerateResponse(GenerateResponse):
    order_id: str
