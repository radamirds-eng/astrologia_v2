# Robokassa Payment Provider

**Package:** PAYMENT-PROVIDER-01  
**Status:** Implemented — Robokassa provider alongside existing `manual_mock` foundation.

---

## Overview

Robokassa is the first real payment provider. It adds payment URL creation and ResultURL callback verification without replacing manual payments or demo modes.

```text
pending_payment order
→ POST /api/payments/robokassa/create
→ redirect to Robokassa payment URL
→ POST /api/payments/robokassa/result (ResultURL)
→ verify signature (Password #2)
→ payment paid + order paid + finance ledger
```

**Mini App paid checkout** is implemented in **CHECKOUT-FLOW-01** — see [CHECKOUT_FLOW.md](./CHECKOUT_FLOW.md). Legacy post-generation orders still work via `POST /api/generate`.

---

## Environment variables

| Variable | Default | Purpose |
|----------|---------|---------|
| `ROBOKASSA_ENABLED` | `false` | Gate Robokassa endpoints |
| `ROBOKASSA_TEST_MODE` | `true` | Adds `IsTest=1` to payment URL |
| `ROBOKASSA_MERCHANT_LOGIN` | empty | Merchant login |
| `ROBOKASSA_PASSWORD1` | empty | Payment request signature |
| `ROBOKASSA_PASSWORD2` | empty | ResultURL verification |
| `ROBOKASSA_HASH_ALGORITHM` | `md5` | `md5` or `sha256` |
| `ROBOKASSA_PAYMENT_URL` | Robokassa Index.aspx URL | Payment start URL |
| `ROBOKASSA_SUCCESS_URL` | empty | Mini App SuccessURL, e.g. `http://localhost:3000/payment/success` |
| `ROBOKASSA_FAIL_URL` | empty | Mini App FailURL, e.g. `http://localhost:3000/payment/fail` |
| `ROBOKASSA_DEFAULT_CULTURE` | `ru` | Culture param |

When `ROBOKASSA_ENABLED=true`, missing login/passwords return `ROBOKASSA_NOT_CONFIGURED`.

**Never commit real Password #1 / #2.**

---

## API endpoints

| Method | Path | Purpose |
|--------|------|---------|
| `POST` | `/api/payments/robokassa/create` | Create pending Robokassa payment + URL |
| `POST` | `/api/payments/robokassa/result` | ResultURL callback — **source of truth** |
| `GET` | `/api/payments/robokassa/success` | User redirect ack only |
| `GET` | `/api/payments/robokassa/fail` | User redirect ack only |

### Create request

```json
{ "orderId": "ord-abc123" }
```

### Create response

```json
{
  "paymentId": "pay-abc123",
  "orderId": "ord-abc123",
  "provider": "robokassa",
  "paymentUrl": "https://auth.robokassa.ru/Merchant/Index.aspx?...",
  "method": "GET",
  "invId": 1710000001
}
```

### ResultURL success response

Plain text:

```text
OK{InvId}
```

---

## Signature formulas

**Payment request (Password #1):**

```text
MerchantLogin:OutSum:InvId:Password1:Shp_orderId=...:Shp_paymentId=...:Shp_tenantId=...
```

`Shp_*` parameters are sorted alphabetically. `OutSum` uses two decimals (e.g. `2490.00`).

**ResultURL (Password #2):**

```text
OutSum:InvId:Password2:Shp_orderId=...:Shp_paymentId=...:Shp_tenantId=...
```

Hash: MD5 or SHA256 hex **uppercase**.

Custom params stored on payment:

- `Shp_orderId`
- `Shp_paymentId`
- `Shp_tenantId`

`InvId` is a numeric invoice id stored as `providerInvoiceId` — not the internal `pay-*` id.

---

## Security rules

- Only **ResultURL** marks payment/order as paid.
- **SuccessURL** and **FailURL** do not mutate payment state.
- Invalid signature or amount mismatch → no payment/order/ledger update.
- Duplicate valid ResultURL → idempotent `OK{InvId}`.
- Passwords and full signature bases are never logged.

---

## Local test commands

1. Enable Robokassa in backend `.env` (test credentials only).
2. Generate a paid order:

```bash
curl -X POST http://localhost:8000/api/generate \
  -H "Content-Type: application/json" \
  -d @docs/examples/generate-low-ticket-request.json
curl "http://localhost:8000/api/creator/orders?limit=5"
```

3. Create Robokassa payment:

```bash
curl -X POST http://localhost:8000/api/payments/robokassa/create \
  -H "Content-Type: application/json" \
  -d '{"orderId":"ord-..."}'
```

4. Simulate ResultURL with locally computed Password #2 signature (see tests in `backend/tests/test_robokassa_provider.py`).

5. Verify finance:

```bash
curl http://localhost:8000/api/creator/finance/summary
```

---

## Production checklist

- [ ] Set ResultURL in Robokassa cabinet to `https://<host>/api/payments/robokassa/result`
- [ ] Configure SuccessURL and FailURL (HTTPS public URLs)
- [ ] Set `ROBOKASSA_ENABLED=true`
- [ ] Set merchant login and Password #1 / #2 via secure env (not git)
- [ ] Keep `ROBOKASSA_TEST_MODE=true` until a test payment passes
- [ ] Verify ResultURL returns `OK{InvId}`
- [ ] Confirm `/finance` and `/orders` reflect paid state after callback

---

## Known limitations

- Mini App checkout uses `/api/checkout/*` before generation (see [CHECKOUT_FLOW.md](./CHECKOUT_FLOW.md))
- No refunds, recurring payments, iframe, SBP QR, or fiscal receipts
- `manual_mock` remains available for pilot/dev flows

---

## Next package

**PILOT-RELEASE-01** — Production Readiness / Pilot Launch Checklist
