from fastapi import APIRouter, Query

from app.modules.orders import get_creator_report, list_creator_reports
from app.modules.orders.schemas import (
    CreatorReportDetailResponse,
    CreatorReportsListResponse,
    OrderPeriod,
)

router = APIRouter(tags=["creator-reports"])


@router.get(
    "/api/creator/reports",
    response_model=CreatorReportsListResponse,
    response_model_by_alias=True,
)
def creator_reports_list(
    period: OrderPeriod = Query(default="30d"),
    limit: int = Query(default=50, ge=1, le=200),
) -> CreatorReportsListResponse:
    return list_creator_reports(period=period, limit=limit)


@router.get(
    "/api/creator/reports/{report_id}",
    response_model=CreatorReportDetailResponse,
    response_model_by_alias=True,
)
def creator_report_detail(report_id: str) -> CreatorReportDetailResponse:
    return get_creator_report(report_id)
