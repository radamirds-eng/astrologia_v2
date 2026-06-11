from typing import Literal

from pydantic import Field

from app.modules.tenants.schemas import CamelModel

FinanceLedgerEntryType = Literal[
    "gross_revenue",
    "platform_fee",
    "creator_share",
    "payout_requested",
    "payout_paid",
    "refund",
]
PayoutRequestStatus = Literal["requested", "processing", "paid", "rejected"]


class FinanceLedgerEntry(CamelModel):
    id: str
    tenant_id: str = Field(alias="tenantId")
    type: FinanceLedgerEntryType
    amount: int
    currency: str
    order_id: str | None = Field(default=None, alias="orderId")
    payment_id: str | None = Field(default=None, alias="paymentId")
    payout_request_id: str | None = Field(default=None, alias="payoutRequestId")
    description: str | None = None
    created_at: str = Field(alias="createdAt")


class PayoutRequest(CamelModel):
    id: str
    tenant_id: str = Field(alias="tenantId")
    amount: int
    currency: str
    status: PayoutRequestStatus
    note: str | None = None
    requested_at: str = Field(alias="requestedAt")
    processed_at: str | None = Field(default=None, alias="processedAt")


class CreatorFinanceSummaryResponse(CamelModel):
    tenant_id: str = Field(alias="tenantId")
    currency: str
    platform_fee_rate: float = Field(alias="platformFeeRate")
    gross_revenue: int = Field(alias="grossRevenue")
    platform_fee: int = Field(alias="platformFee")
    creator_share: int = Field(alias="creatorShare")
    paid_out: int = Field(alias="paidOut")
    refunds: int = Field(alias="refunds")
    pending_balance: int = Field(alias="pendingBalance")
    available_balance: int = Field(alias="availableBalance")


class CreatorFinanceTransactionsResponse(CamelModel):
    items: list[FinanceLedgerEntry]
    total: int


class CreatorPayoutRequestsResponse(CamelModel):
    items: list[PayoutRequest]
    total: int


class CreatePayoutRequestRequest(CamelModel):
    amount: int
    note: str | None = None


class PayoutRequestResponse(CamelModel):
    payout_request: PayoutRequest = Field(alias="payoutRequest")
