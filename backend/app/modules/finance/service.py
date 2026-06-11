from __future__ import annotations

from datetime import UTC, datetime
from uuid import uuid4

from app.core.config import settings
from app.core.errors import AppError
from app.modules.finance.schemas import (
    CreatorFinanceSummaryResponse,
    CreatorFinanceTransactionsResponse,
    CreatorPayoutRequestsResponse,
    FinanceLedgerEntry,
    PayoutRequest,
    PayoutRequestResponse,
)
from app.modules.finance.store import FinanceLedgerStore, PayoutRequestsStore

OPEN_PAYOUT_STATUSES = {"requested", "processing"}


def _get_ledger_store(store: FinanceLedgerStore | None = None) -> FinanceLedgerStore:
    return store or FinanceLedgerStore()


def _get_payout_store(store: PayoutRequestsStore | None = None) -> PayoutRequestsStore:
    return store or PayoutRequestsStore()


def _timestamp() -> str:
    return datetime.now(tz=UTC).isoformat().replace("+00:00", "Z")


def _tenant_entries(tenant_id: str, store: FinanceLedgerStore) -> list[dict]:
    return [entry for entry in store.list_all() if entry.get("tenantId") == tenant_id]


def _tenant_payouts(tenant_id: str, store: PayoutRequestsStore) -> list[dict]:
    return [item for item in store.list_all() if item.get("tenantId") == tenant_id]


def _sum_by_type(entries: list[dict], entry_type: str) -> int:
    return sum(int(entry.get("amount") or 0) for entry in entries if entry.get("type") == entry_type)


def _pending_balance(payouts: list[dict]) -> int:
    return sum(
        int(item.get("amount") or 0)
        for item in payouts
        if item.get("status") in OPEN_PAYOUT_STATUSES
    )


def _aggregate_summary(tenant_id: str, *, ledger_store: FinanceLedgerStore, payout_store: PayoutRequestsStore) -> CreatorFinanceSummaryResponse:
    entries = _tenant_entries(tenant_id, ledger_store)
    payouts = _tenant_payouts(tenant_id, payout_store)

    gross_revenue = _sum_by_type(entries, "gross_revenue")
    platform_fee = abs(_sum_by_type(entries, "platform_fee"))
    creator_share = _sum_by_type(entries, "creator_share")
    paid_out = abs(_sum_by_type(entries, "payout_paid"))
    refunds = abs(_sum_by_type(entries, "refund"))
    pending_balance = _pending_balance(payouts)
    available_balance = max(0, creator_share - paid_out - pending_balance)

    return CreatorFinanceSummaryResponse(
        tenant_id=tenant_id,
        currency="RUB",
        platform_fee_rate=settings.platform_fee_rate,
        gross_revenue=gross_revenue,
        platform_fee=platform_fee,
        creator_share=creator_share,
        paid_out=paid_out,
        refunds=refunds,
        pending_balance=pending_balance,
        available_balance=available_balance,
    )


def append_payment_ledger_entries(
    *,
    tenant_id: str,
    order_id: str,
    payment_id: str,
    amount: int,
    platform_fee: int,
    creator_share: int,
    currency: str,
    created_at: str,
    ledger_store: FinanceLedgerStore | None = None,
) -> None:
    store = _get_ledger_store(ledger_store)
    entries = [
        FinanceLedgerEntry(
            id=f"led-{uuid4().hex[:8]}",
            tenant_id=tenant_id,
            type="gross_revenue",
            amount=amount,
            currency=currency,
            order_id=order_id,
            payment_id=payment_id,
            description=f"Оплата заказа {order_id}",
            created_at=created_at,
        ),
        FinanceLedgerEntry(
            id=f"led-{uuid4().hex[:8]}",
            tenant_id=tenant_id,
            type="platform_fee",
            amount=-platform_fee,
            currency=currency,
            order_id=order_id,
            payment_id=payment_id,
            description="Комиссия платформы",
            created_at=created_at,
        ),
        FinanceLedgerEntry(
            id=f"led-{uuid4().hex[:8]}",
            tenant_id=tenant_id,
            type="creator_share",
            amount=creator_share,
            currency=currency,
            order_id=order_id,
            payment_id=payment_id,
            description="Доля автора",
            created_at=created_at,
        ),
    ]
    store.append([entry.model_dump(by_alias=True) for entry in entries])


def get_finance_summary(
    tenant_id: str | None = None,
    *,
    ledger_store: FinanceLedgerStore | None = None,
    payout_store: PayoutRequestsStore | None = None,
) -> CreatorFinanceSummaryResponse:
    tenant = tenant_id or settings.default_tenant_id
    return _aggregate_summary(
        tenant,
        ledger_store=_get_ledger_store(ledger_store),
        payout_store=_get_payout_store(payout_store),
    )


def list_finance_transactions(
    *,
    tenant_id: str | None = None,
    limit: int = 50,
    ledger_store: FinanceLedgerStore | None = None,
) -> CreatorFinanceTransactionsResponse:
    tenant = tenant_id or settings.default_tenant_id
    entries = _tenant_entries(tenant, _get_ledger_store(ledger_store))
    entries.sort(key=lambda item: item.get("createdAt", ""), reverse=True)
    items = [FinanceLedgerEntry.model_validate(item) for item in entries[:limit]]
    return CreatorFinanceTransactionsResponse(items=items, total=len(entries))


def list_creator_payout_requests(
    *,
    tenant_id: str | None = None,
    payout_store: PayoutRequestsStore | None = None,
) -> CreatorPayoutRequestsResponse:
    tenant = tenant_id or settings.default_tenant_id
    payouts = _tenant_payouts(tenant, _get_payout_store(payout_store))
    payouts.sort(key=lambda item: item.get("requestedAt", ""), reverse=True)
    items = [PayoutRequest.model_validate(item) for item in payouts]
    return CreatorPayoutRequestsResponse(items=items, total=len(items))


def create_payout_request(
    amount: int,
    note: str | None = None,
    *,
    tenant_id: str | None = None,
    ledger_store: FinanceLedgerStore | None = None,
    payout_store: PayoutRequestsStore | None = None,
) -> PayoutRequestResponse:
    if amount <= 0:
        raise AppError("INVALID_PAYOUT_AMOUNT", "Payout amount must be greater than zero", 400)

    tenant = tenant_id or settings.default_tenant_id
    ledger = _get_ledger_store(ledger_store)
    payouts = _get_payout_store(payout_store)
    summary = _aggregate_summary(tenant, ledger_store=ledger, payout_store=payouts)

    if amount > summary.available_balance:
        raise AppError(
            "INSUFFICIENT_BALANCE",
            "Requested payout amount exceeds available balance",
            400,
        )

    now = _timestamp()
    payout_id = f"payout-{uuid4().hex[:8]}"
    payout = PayoutRequest(
        id=payout_id,
        tenant_id=tenant,
        amount=amount,
        currency=summary.currency,
        status="requested",
        note=note,
        requested_at=now,
    )
    payouts.save(payout.model_dump(by_alias=True))

    ledger.append(
        [
            FinanceLedgerEntry(
                id=f"led-{uuid4().hex[:8]}",
                tenant_id=tenant,
                type="payout_requested",
                amount=-amount,
                currency=summary.currency,
                payout_request_id=payout_id,
                description="Запрос выплаты",
                created_at=now,
            ).model_dump(by_alias=True)
        ]
    )

    return PayoutRequestResponse(payout_request=payout)
