# PILOT-PAID-01 — Paid Pilot Smoke Runbook

**Package:** PILOT-PAID-01  
**Status:** Runbook for the first paid pilot with Robokassa checkout-before-generation.

Payment is confirmed **only** via Robokassa ResultURL (`POST /api/payments/robokassa/result`). SuccessURL and FailURL are redirect acks only — they never mark an order paid.

See also: [CHECKOUT_FLOW.md](./CHECKOUT_FLOW.md), [PAYMENT_PROVIDER_ROBOKASSA.md](./PAYMENT_PROVIDER_ROBOKASSA.md).

---

## Environment matrix

### Backend (root `.env`)

```bash
ROBOKASSA_ENABLED=true
ROBOKASSA_TEST_MODE=true
ROBOKASSA_MERCHANT_LOGIN=<merchant_login>
ROBOKASSA_PASSWORD1=<password1>
ROBOKASSA_PASSWORD2=<password2>
ROBOKASSA_HASH_ALGORITHM=md5
ROBOKASSA_PAYMENT_URL=https://auth.robokassa.ru/Merchant/Index.aspx
ROBOKASSA_SUCCESS_URL=http://localhost:3000/payment/success
ROBOKASSA_FAIL_URL=http://localhost:3000/payment/fail
```

Restart backend after changing Robokassa env.

### Mini App (`apps/miniapp/.env.local`)

```bash
NEXT_PUBLIC_RUNTIME_SOURCE=api
NEXT_PUBLIC_DATA_SOURCE=api
NEXT_PUBLIC_ANALYTICS_SOURCE=api
NEXT_PUBLIC_TENANT_SLUG=demo-astrologer
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

### Creator Panel (`apps/creator-panel/.env.local`)

```bash
NEXT_PUBLIC_DATA_SOURCE=api
NEXT_PUBLIC_CREATOR_DATA_SOURCE=api
NEXT_PUBLIC_AUTH_MODE=backend
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

### Production callback URLs (Robokassa cabinet)

| Setting | Value |
|---------|-------|
| ResultURL | `https://<backend-domain>/api/payments/robokassa/result` |
| SuccessURL | `https://<miniapp-domain>/payment/success` |
| FailURL | `https://<miniapp-domain>/payment/fail` |

**Local dev note:** real Robokassa ResultURL requires a public HTTPS tunnel to your backend (e.g. ngrok). For local verification use `scripts/pilot-e2e-smoke.sh` with simulated ResultURL and backend pytest — no external Robokassa network calls.

---

## Backend-only smoke (14 steps)

Automated via `scripts/pilot-e2e-smoke.sh` when `ROBOKASSA_ENABLED=true`:

| # | Step | Expected |
|---|------|----------|
| 1 | `GET /health` | 200 OK |
| 2 | `POST /api/checkout/create` (low-ticket payload) | `orderId`, `paymentId`, `paymentUrl` |
| 3 | Order in store | `paymentStatus=pending_payment`, `generationStatus=pending` |
| 4 | `GET /api/checkout/{orderId}/status` | `canGenerate=false` |
| 5 | Payment URL params | Contains `MerchantLogin`, `OutSum`, `InvId`, `SignatureValue` |
| 6 | Simulate `POST /api/payments/robokassa/result` | Response `OK{InvId}` |
| 7 | Order after ResultURL | `paymentStatus=paid` |
| 8 | Checkout status after ResultURL | `canGenerate=true` |
| 9 | `POST /api/checkout/{orderId}/generate` | `generation_id`, `status=completed` |
| 10 | Same order report | `generationId` linked to generation |
| 11 | Order count | Exactly one order with checkout `orderId` |
| 12 | `GET /api/creator/finance/summary` | `grossRevenue > 0` (increased vs baseline) |
| 13 | `GET /api/creator/orders` | Paid checkout order visible |
| 14 | `GET /api/creator/finance/transactions` | Ledger entries present |

**Command:**

```bash
ROBOKASSA_ENABLED=true ROBOKASSA_PASSWORD2=<password2> bash scripts/pilot-e2e-smoke.sh http://localhost:8000
```

Default smoke (no Robokassa) uses manual payment path — still required for CI/dev without Robokassa secrets.

---

## Mini App browser smoke (10 steps)

Manual verification with three terminals (backend, Mini App, optional Creator Panel):

| # | Step | Expected |
|---|------|----------|
| 1 | Set Mini App API env (see above) | App loads published runtime |
| 2 | Select paid product (e.g. low ticket) | Product detail opens |
| 3 | Fill birth data + questionnaire if needed | Draft saved |
| 4 | Confirmation → CTA | Redirect to Robokassa payment URL |
| 5 | Complete test payment or simulate ResultURL on backend | Payment recorded |
| 6 | Return to `/payment/success` | Page polls backend status |
| 7 | Status poll returns paid | "Оплата подтверждена" + generate CTA |
| 8 | Click "Создать разбор" | Generation runs |
| 9 | Result page opens | Report content visible |
| 10 | Free product in demo mode | Still uses `/flow/generation` unchanged |

---

## Creator Panel smoke (6 steps)

| # | Step | Expected |
|---|------|----------|
| 1 | Set Creator Panel API env | Pages load without crash |
| 2 | Open `/orders` | Paid checkout order listed with "Оплачен" |
| 3 | Order detail | Generation linked, status "Готов" |
| 4 | Open `/finance` | Revenue reflects paid order |
| 5 | Ledger/transactions | Entries after ResultURL |
| 6 | `NEXT_PUBLIC_DATA_SOURCE=demo` | Demo snapshot still works |

---

## Verification commands

```bash
pnpm install
pnpm -w lint && pnpm -w typecheck && pnpm -w build
cd backend && python3 -m pytest && cd ..
bash scripts/pilot-e2e-smoke.sh http://localhost:8000
ROBOKASSA_ENABLED=true ROBOKASSA_PASSWORD2=... bash scripts/pilot-e2e-smoke.sh http://localhost:8000
```

---

## Known limitations

- No real auth; default tenant only
- JSON file storage; no Postgres
- Local ResultURL requires tunnel for real Robokassa callbacks
- Manual browser steps required for full UI verification
- `manual_mock` provider preserved for dev/pilot without Robokassa

---

## Next package

**PILOT-RELEASE-01** — Production readiness, deployment env validation, pilot launch checklist.
