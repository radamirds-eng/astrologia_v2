from __future__ import annotations

from collections import defaultdict
from datetime import UTC, datetime, timedelta
from uuid import uuid4

from app.core.config import settings
from app.core.errors import AppError
from app.modules.analytics.schemas import (
    AnalyticsEventsIngestRequest,
    AnalyticsEventsIngestResponse,
    AnalyticsPeriod,
    CreatorAnalyticsProductMetric,
    CreatorAnalyticsProductsResponse,
    CreatorAnalyticsSummaryResponse,
    CreatorAnalyticsTimeseriesPoint,
    CreatorAnalyticsTimeseriesResponse,
    VALID_EVENT_NAMES,
)
from app.modules.analytics.store import AnalyticsStore

EVENT_COUNT_FIELDS = {
    "app_open": "mini_app_opens",
    "product_view": "product_views",
    "form_start": "form_starts",
    "form_submit": "form_submits",
    "report_generated": "reports_generated",
    "payment_started": "payment_starts",
    "payment_completed": "payment_completed",
}


def _parse_occurred_at(value: str) -> datetime:
    normalized = value.replace("Z", "+00:00")
    try:
        parsed = datetime.fromisoformat(normalized)
    except ValueError as exc:
        raise AppError("INVALID_OCCURRED_AT", "occurredAt must be ISO-8601 datetime", 400) from exc
    if parsed.tzinfo is None:
        return parsed.replace(tzinfo=UTC)
    return parsed.astimezone(UTC)


def _period_window(period: AnalyticsPeriod, now: datetime | None = None) -> tuple[datetime, datetime]:
    current = now or datetime.now(tz=UTC)
    if period == "today":
        start = current.replace(hour=0, minute=0, second=0, microsecond=0)
        return start, current
    days = {"7d": 7, "30d": 30, "90d": 90}[period]
    start = (current - timedelta(days=days)).replace(hour=0, minute=0, second=0, microsecond=0)
    return start, current


def _get_store(store: AnalyticsStore | None = None) -> AnalyticsStore:
    return store or AnalyticsStore()


def _filter_events(
    period: AnalyticsPeriod,
    tenant_id: str | None = None,
    store: AnalyticsStore | None = None,
) -> list[dict]:
    tenant = tenant_id or settings.default_tenant_id
    start, end = _period_window(period)
    filtered: list[dict] = []
    for event in _get_store(store).list_all():
        if event.get("tenantId") != tenant:
            continue
        occurred_at = event.get("occurredAt")
        if not isinstance(occurred_at, str):
            continue
        try:
            occurred = _parse_occurred_at(occurred_at)
        except AppError:
            continue
        if start <= occurred <= end:
            filtered.append(event)
    return filtered


def _count_by_event_name(events: list[dict]) -> dict[str, int]:
    counts = {name: 0 for name in VALID_EVENT_NAMES}
    for event in events:
        name = event.get("eventName")
        if name in counts:
            counts[name] += 1
    return counts


def _conversion_rate(reports_generated: int, form_starts: int) -> float:
    denominator = max(form_starts, 1)
    return round((reports_generated / denominator) * 100, 1)


def ingest_analytics_events(payload: AnalyticsEventsIngestRequest) -> AnalyticsEventsIngestResponse:
    if not payload.events:
        raise AppError("EMPTY_EVENTS", "events must not be empty", 400)

    stored_records: list[dict] = []
    ingested_at = datetime.now(tz=UTC).isoformat().replace("+00:00", "Z")

    for event in payload.events:
        if event.event_name not in VALID_EVENT_NAMES:
            raise AppError("INVALID_EVENT_NAME", f"Unknown event name: {event.event_name}", 400)

        _parse_occurred_at(event.occurred_at)

        stored_records.append(
            {
                "id": str(uuid4()),
                "eventName": event.event_name,
                "tenantId": event.tenant_id,
                "anonymousSessionId": event.anonymous_session_id,
                "occurredAt": event.occurred_at,
                "source": event.source,
                "productType": event.product_type,
                "payload": event.payload or {},
                "ingestedAt": ingested_at,
            }
        )

    _get_store().append(stored_records)
    return AnalyticsEventsIngestResponse(accepted=len(stored_records))


def get_creator_analytics_summary(
    period: AnalyticsPeriod = "7d",
    tenant_id: str | None = None,
) -> CreatorAnalyticsSummaryResponse:
    tenant = tenant_id or settings.default_tenant_id
    counts = _count_by_event_name(_filter_events(period, tenant))

    return CreatorAnalyticsSummaryResponse(
        tenant_id=tenant,
        period=period,
        mini_app_opens=counts["app_open"],
        product_views=counts["product_view"],
        form_starts=counts["form_start"],
        form_submits=counts["form_submit"],
        reports_generated=counts["report_generated"],
        payment_starts=counts["payment_started"],
        payment_completed=counts["payment_completed"],
        conversion_rate=_conversion_rate(counts["report_generated"], counts["form_start"]),
    )


def get_creator_analytics_timeseries(
    period: AnalyticsPeriod = "7d",
    tenant_id: str | None = None,
) -> CreatorAnalyticsTimeseriesResponse:
    tenant = tenant_id or settings.default_tenant_id
    events = _filter_events(period, tenant)
    grouped: dict[str, dict[str, int]] = defaultdict(
        lambda: {"app_open": 0, "product_view": 0, "form_submit": 0, "report_generated": 0}
    )

    for event in events:
        occurred_at = event.get("occurredAt")
        event_name = event.get("eventName")
        if not isinstance(occurred_at, str) or event_name not in {
            "app_open",
            "product_view",
            "form_submit",
            "report_generated",
        }:
            continue
        try:
            day = _parse_occurred_at(occurred_at).date().isoformat()
        except AppError:
            continue
        grouped[day][event_name] += 1

    points = [
        CreatorAnalyticsTimeseriesPoint(
            date=day,
            app_open=values["app_open"],
            product_view=values["product_view"],
            form_submit=values["form_submit"],
            report_generated=values["report_generated"],
        )
        for day, values in sorted(grouped.items())
    ]

    return CreatorAnalyticsTimeseriesResponse(tenant_id=tenant, period=period, points=points)


def get_creator_analytics_products(
    period: AnalyticsPeriod = "7d",
    tenant_id: str | None = None,
) -> CreatorAnalyticsProductsResponse:
    tenant = tenant_id or settings.default_tenant_id
    events = _filter_events(period, tenant)
    grouped: dict[str, dict[str, int]] = defaultdict(
        lambda: {
            "product_views": 0,
            "form_starts": 0,
            "form_submits": 0,
            "reports_generated": 0,
        }
    )

    for event in events:
        product_type = event.get("productType") or "unknown"
        event_name = event.get("eventName")
        if event_name == "product_view":
            grouped[product_type]["product_views"] += 1
        elif event_name == "form_start":
            grouped[product_type]["form_starts"] += 1
        elif event_name == "form_submit":
            grouped[product_type]["form_submits"] += 1
        elif event_name == "report_generated":
            grouped[product_type]["reports_generated"] += 1

    products = [
        CreatorAnalyticsProductMetric(
            product_type=product_type,
            product_views=values["product_views"],
            form_starts=values["form_starts"],
            form_submits=values["form_submits"],
            reports_generated=values["reports_generated"],
            conversion_rate=_conversion_rate(values["reports_generated"], values["form_starts"]),
        )
        for product_type, values in sorted(grouped.items(), key=lambda item: item[0])
    ]

    return CreatorAnalyticsProductsResponse(tenant_id=tenant, period=period, products=products)
