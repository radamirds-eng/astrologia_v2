from typing import Literal

from pydantic import Field

from app.modules.tenants.schemas import CamelModel

AnalyticsEventName = Literal[
    "app_open",
    "product_view",
    "form_start",
    "form_submit",
    "report_generated",
    "payment_started",
    "payment_completed",
]
AnalyticsEventSource = Literal["miniapp", "creator-panel", "backend"]
AnalyticsPeriod = Literal["today", "7d", "30d", "90d"]

VALID_EVENT_NAMES = {
    "app_open",
    "product_view",
    "form_start",
    "form_submit",
    "report_generated",
    "payment_started",
    "payment_completed",
}


class AnalyticsEventPayload(CamelModel):
    event_name: str = Field(alias="eventName")
    tenant_id: str = Field(alias="tenantId")
    anonymous_session_id: str = Field(alias="anonymousSessionId")
    occurred_at: str = Field(alias="occurredAt")
    source: AnalyticsEventSource
    product_type: str | None = Field(default=None, alias="productType")
    payload: dict | None = None


class AnalyticsEventsIngestRequest(CamelModel):
    events: list[AnalyticsEventPayload]


class AnalyticsEventsIngestResponse(CamelModel):
    accepted: int


class CreatorAnalyticsSummaryResponse(CamelModel):
    tenant_id: str = Field(alias="tenantId")
    period: AnalyticsPeriod
    mini_app_opens: int = Field(alias="miniAppOpens")
    product_views: int = Field(alias="productViews")
    form_starts: int = Field(alias="formStarts")
    form_submits: int = Field(alias="formSubmits")
    reports_generated: int = Field(alias="reportsGenerated")
    payment_starts: int = Field(alias="paymentStarts")
    payment_completed: int = Field(alias="paymentCompleted")
    conversion_rate: float = Field(alias="conversionRate")


class CreatorAnalyticsTimeseriesPoint(CamelModel):
    date: str
    app_open: int = Field(alias="appOpen")
    product_view: int = Field(alias="productView")
    form_submit: int = Field(alias="formSubmit")
    report_generated: int = Field(alias="reportGenerated")


class CreatorAnalyticsTimeseriesResponse(CamelModel):
    tenant_id: str = Field(alias="tenantId")
    period: AnalyticsPeriod
    points: list[CreatorAnalyticsTimeseriesPoint]


class CreatorAnalyticsProductMetric(CamelModel):
    product_type: str = Field(alias="productType")
    product_views: int = Field(alias="productViews")
    form_starts: int = Field(alias="formStarts")
    form_submits: int = Field(alias="formSubmits")
    reports_generated: int = Field(alias="reportsGenerated")
    conversion_rate: float = Field(alias="conversionRate")


class CreatorAnalyticsProductsResponse(CamelModel):
    tenant_id: str = Field(alias="tenantId")
    period: AnalyticsPeriod
    products: list[CreatorAnalyticsProductMetric]
