# Checkout Flow — Mini App Paid Checkout Before Generation

CHECKOUT-FLOW-01 implements paid checkout **before** report generation for the Mini App API mode.

## Overview

| Flow | Path |
|------|------|
| Free or demo | Confirmation → `/flow/generation` → `POST /api/generate` (unchanged) |
| Paid + API | Confirmation → `POST /api/checkout/create` → Robokassa → `/payment/success` → poll status → `POST /api/checkout/{orderId}/generate` → result |

Payment is confirmed only via Robokassa **ResultURL** (`POST /api/payments/robokassa/result`). The Mini App SuccessURL and Success page **poll** backend status — they never mark an order paid locally.

## Backend endpoints

| Method | Path | Purpose |
|--------|------|---------|
| `POST` | `/api/checkout/create` | Create pending order + Robokassa payment URL (paid products only) |
| `GET` | `/api/checkout/{orderId}/status` | Payment/generation status + `canGenerate` |
| `POST` | `/api/checkout/{orderId}/generate` | Generate report after payment (idempotent) |

Shared contracts: `packages/api-contracts/src/checkoutBackend.ts`.

## Order lifecycle

1. **Create checkout** — order `status=new`, `paymentStatus=pending_payment`, `generationStatus=pending`, placeholder report `generationId=checkout-pending-{orderId}`, `checkoutPayload` stores the generate request.
2. **ResultURL** — existing Robokassa handler sets `paymentStatus=paid` and writes finance ledger entries.
3. **Generate** — `generate_product(..., create_order=False)` runs generation, then `complete_checkout_order_generation()` updates the same order (no duplicate order).

Legacy `POST /api/generate` still creates an order after generation for backward compatibility.

## Robokassa cabinet URLs

Configure in `.env` / Robokassa merchant settings:

| Setting | Suggested value |
|---------|-----------------|
| ResultURL | `https://<backend-host>/api/payments/robokassa/result` |
| SuccessURL | `https://<miniapp-host>/payment/success` |
| FailURL | `https://<miniapp-host>/payment/fail` |

SuccessURL may include `?orderId=...`; the Mini App also reads `orderId` from local checkout context.

## Mini App integration

- `apps/miniapp/src/features/api/checkoutApi.ts` — API client
- `apps/miniapp/src/features/checkout/checkoutFlowService.ts` — create, poll, generate orchestration
- `apps/miniapp/src/app/payment/success/page.tsx` — poll + generate CTA
- `apps/miniapp/src/app/payment/fail/page.tsx` — failure copy + back link
- Confirmation CTA uses checkout when `NEXT_PUBLIC_DATA_SOURCE=api` and product is paid

Analytics events emitted in API mode:

- `payment_started` — before redirect to Robokassa
- `payment_completed` — when status poll returns `paymentStatus=paid`
- `report_generated` — after successful checkout generate

## Local verification

```bash
# Backend with Robokassa test credentials
ROBOKASSA_ENABLED=true pnpm --filter backend dev

# Mini App API mode
NEXT_PUBLIC_DATA_SOURCE=api NEXT_PUBLIC_ANALYTICS_SOURCE=api pnpm --filter miniapp dev

# Smoke (optional Robokassa checkout block)
ROBOKASSA_ENABLED=true ROBOKASSA_PASSWORD2=... bash scripts/pilot-e2e-smoke.sh http://localhost:8000
```

## Next package

**PILOT-RELEASE-01** — Production readiness / pilot launch checklist.
