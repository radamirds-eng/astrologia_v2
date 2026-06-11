# Payments & Finance Foundation

**Package:** PAYMENTS-FINANCE-FOUNDATION-01  
**Status:** Implemented — manual/mock payments, finance ledger, payout request MVP, Creator Panel `/finance` API adapter.

---

## Overview

This package adds the first backend foundation for payments and creator finance without connecting a real payment provider.

Flow:

1. Successful `POST /api/generate` creates an order with `paymentStatus=pending_payment` for paid products.
2. `POST /api/payments/manual/create` creates a pending `manual_mock` payment for the order.
3. `POST /api/payments/manual/complete` marks payment paid, updates order to `paid`, and appends ledger entries.
4. Creator Panel `/finance` reads summary, transactions, and payout requests in API mode.

---

## Storage (JSON)

| File | Purpose |
|------|---------|
| `backend/data/payments.json` | Payment records linked to orders |
| `backend/data/finance_ledger.json` | Append-only finance ledger entries |
| `backend/data/payout_requests.json` | Creator payout requests |

Environment variables (see `.env.example`):

```bash
PAYMENTS_STORAGE=backend/data/payments.json
FINANCE_LEDGER_STORAGE=backend/data/finance_ledger.json
PAYOUT_REQUESTS_STORAGE=backend/data/payout_requests.json
PLATFORM_FEE_RATE=0.20
```

---

## API Endpoints

### Manual payments

| Method | Path | Description |
|--------|------|-------------|
| `POST` | `/api/payments/manual/create` | Create pending manual payment for order |
| `POST` | `/api/payments/manual/complete` | Complete payment; update order + ledger |

Request bodies:

```json
{ "orderId": "ord-abc123" }
{ "paymentId": "pay-abc123" }
```

### Creator finance

| Method | Path | Description |
|--------|------|-------------|
| `GET` | `/api/creator/finance/summary` | Revenue, fees, balances |
| `GET` | `/api/creator/finance/transactions?limit=50` | Ledger entries |
| `GET` | `/api/creator/finance/payout-requests` | Payout request history |
| `POST` | `/api/creator/finance/payout-requests` | Create payout request |

---

## Ledger on payment complete

For each completed payment, three ledger entries are appended:

| Type | Amount sign | Meaning |
|------|-------------|---------|
| `gross_revenue` | `+amount` | Gross payment |
| `platform_fee` | `-platformFee` | Platform commission (`PLATFORM_FEE_RATE`) |
| `creator_share` | `+creatorShare` | Creator share after fee |

Summary formulas:

- `grossRevenue` — sum of `gross_revenue`
- `platformFee` — sum of abs(`platform_fee`)
- `creatorShare` — sum of `creator_share`
- `paidOut` — sum of abs(`payout_paid`)
- `pendingBalance` — sum of open payout request amounts (`requested`, `processing`)
- `availableBalance` — `creatorShare - paidOut - pendingBalance`

---

## Creator Panel adapter

When `NEXT_PUBLIC_DATA_SOURCE=api`:

- `/finance` loads backend data via `financeSnapshotService.ts`
- Maps backend responses to existing UI types (`FinanceMockSnapshot`)
- Demo mode unchanged (`NEXT_PUBLIC_DATA_SOURCE=demo`)
- API fallback shows demo snapshot + error banner if backend unavailable

Product revenue breakdown is not yet available from backend — placeholder row shown in API mode.

Payout UI remains display-only; payout requests can be created via `POST /api/creator/finance/payout-requests`.

---

## Smoke script

`scripts/pilot-e2e-smoke.sh` extends the orders check with:

1. Find or create order with `pending_payment`
2. Manual payment create + complete
3. Finance summary assert `grossRevenue > 0` or `creatorShare > 0`

---

## Non-goals (this package)

- Real payment provider / acquiring
- Webhooks
- Real refunds / payout execution
- Postgres persistence
- Finance UI redesign

---

## Next package

**CHECKOUT-FLOW-01** — Mini App Paid Checkout Before Generation (Robokassa backend is in [PAYMENT_PROVIDER_ROBOKASSA.md](./PAYMENT_PROVIDER_ROBOKASSA.md))
