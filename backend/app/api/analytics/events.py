from fastapi import APIRouter

from app.modules.analytics import ingest_analytics_events
from app.modules.analytics.schemas import (
    AnalyticsEventsIngestRequest,
    AnalyticsEventsIngestResponse,
)

router = APIRouter(tags=["analytics"])


@router.post(
    "/api/analytics/events",
    response_model=AnalyticsEventsIngestResponse,
    response_model_by_alias=True,
)
def analytics_events(payload: AnalyticsEventsIngestRequest) -> AnalyticsEventsIngestResponse:
    return ingest_analytics_events(payload)
