from fastapi import APIRouter, Query

from app.modules.analytics import (
    get_creator_analytics_products,
    get_creator_analytics_summary,
    get_creator_analytics_timeseries,
)
from app.modules.analytics.schemas import (
    AnalyticsPeriod,
    CreatorAnalyticsProductsResponse,
    CreatorAnalyticsSummaryResponse,
    CreatorAnalyticsTimeseriesResponse,
)

router = APIRouter(tags=["creator-analytics"])


@router.get(
    "/api/creator/analytics/summary",
    response_model=CreatorAnalyticsSummaryResponse,
    response_model_by_alias=True,
)
def creator_analytics_summary(
    period: AnalyticsPeriod = Query(default="7d"),
) -> CreatorAnalyticsSummaryResponse:
    return get_creator_analytics_summary(period=period)


@router.get(
    "/api/creator/analytics/timeseries",
    response_model=CreatorAnalyticsTimeseriesResponse,
    response_model_by_alias=True,
)
def creator_analytics_timeseries(
    period: AnalyticsPeriod = Query(default="7d"),
) -> CreatorAnalyticsTimeseriesResponse:
    return get_creator_analytics_timeseries(period=period)


@router.get(
    "/api/creator/analytics/products",
    response_model=CreatorAnalyticsProductsResponse,
    response_model_by_alias=True,
)
def creator_analytics_products(
    period: AnalyticsPeriod = Query(default="7d"),
) -> CreatorAnalyticsProductsResponse:
    return get_creator_analytics_products(period=period)
