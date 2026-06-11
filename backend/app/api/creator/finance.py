from fastapi import APIRouter, Query

from app.modules.finance import (
    create_payout_request,
    get_finance_summary,
    list_creator_payout_requests,
    list_finance_transactions,
)
from app.modules.finance.schemas import (
    CreatePayoutRequestRequest,
    CreatorFinanceSummaryResponse,
    CreatorFinanceTransactionsResponse,
    CreatorPayoutRequestsResponse,
    PayoutRequestResponse,
)

router = APIRouter(tags=["creator-finance"])


@router.get(
    "/api/creator/finance/summary",
    response_model=CreatorFinanceSummaryResponse,
    response_model_by_alias=True,
)
def creator_finance_summary() -> CreatorFinanceSummaryResponse:
    return get_finance_summary()


@router.get(
    "/api/creator/finance/transactions",
    response_model=CreatorFinanceTransactionsResponse,
    response_model_by_alias=True,
)
def creator_finance_transactions(
    limit: int = Query(default=50, ge=1, le=200),
) -> CreatorFinanceTransactionsResponse:
    return list_finance_transactions(limit=limit)


@router.get(
    "/api/creator/finance/payout-requests",
    response_model=CreatorPayoutRequestsResponse,
    response_model_by_alias=True,
)
def creator_finance_payout_requests() -> CreatorPayoutRequestsResponse:
    return list_creator_payout_requests()


@router.post(
    "/api/creator/finance/payout-requests",
    response_model=PayoutRequestResponse,
    response_model_by_alias=True,
)
def creator_finance_create_payout_request(
    payload: CreatePayoutRequestRequest,
) -> PayoutRequestResponse:
    return create_payout_request(payload.amount, payload.note)
