# Astro Platform Backend

Python FastAPI backend foundation for the Astro Platform monorepo.

## Status

This backend now includes the BE-03 product generation foundation with a real local Astro Engine MVP, explicit generation lifecycle statuses, hardened JSON persistence, and BE-TENANT-01 tenant draft/publish/public runtime config. It still avoids production claims and keeps AI generation, astrology calculation, and persistence as clearly separated seams.

## Endpoints

- `GET /health` — simple liveness check
- `GET /api/platform/status` — platform readiness placeholder
- `GET /api/miniapp/readiness` — integration readiness check for Mini App/API mode
- `POST /api/astro/calculate` — contract-shaped astro calculation in `dev` or `real` mode
- `POST /api/generate` — validated generation flow with lifecycle persistence and nested astro data
- `GET /api/generations` — lightweight generation list for debugging/ops use
- `GET /api/generations/{generation_id}` — full generation record retrieval
- `GET /api/creator/session` — demo creator session + permissions (no real login MVP)
- `GET /api/creator/permissions` — permission list for current demo creator
- `GET /api/creator/tenant` — default tenant metadata (no auth MVP)
- `GET /api/creator/tenant/draft` — load or seed tenant draft config
- `PUT /api/creator/tenant/draft` — save tenant draft config
- `POST /api/creator/tenant/publish` — validate and publish draft config
- `GET /api/public/tenants/{tenant_slug}/runtime` — public published runtime config
- `GET /api/creator/analytics/summary` — aggregated analytics counts (default tenant, period query)
- `GET /api/creator/analytics/timeseries` — daily analytics counts
- `GET /api/creator/analytics/products` — product-level analytics metrics
- `POST /api/analytics/events` — ingest analytics events (Mini App and other sources)
- `GET /api/creator/orders` — paginated orders list (default tenant, filters)
- `GET /api/creator/orders/{order_id}` — order detail
- `GET /api/creator/reports` — report list derived from orders
- `GET /api/creator/reports/{report_id}` — report detail by generation id
- `POST /api/payments/manual/create` — create pending manual payment for order
- `POST /api/payments/manual/complete` — complete manual payment; update order + ledger
- `POST /api/checkout/create` — create pending order + Robokassa payment (paid products)
- `GET /api/checkout/{order_id}/status` — checkout payment/generation status
- `POST /api/checkout/{order_id}/generate` — generate report after payment
- `POST /api/payments/robokassa/create` — create Robokassa payment URL (when enabled)
- `POST /api/payments/robokassa/result` — Robokassa ResultURL callback (source of truth)
- `GET /api/payments/robokassa/success` — SuccessURL redirect ack (no payment mutation)
- `GET /api/payments/robokassa/fail` — FailURL redirect ack (no payment mutation)
- `GET /api/creator/finance/summary` — creator finance summary (default tenant)
- `GET /api/creator/finance/transactions` — finance ledger entries
- `GET /api/creator/finance/payout-requests` — payout request history
- `POST /api/creator/finance/payout-requests` — create payout request

## Local Development

From the monorepo root:

```bash
pnpm dev:backend
```

Or from this directory:

```bash
pip install -e ".[dev]"
python -m uvicorn app.main:app --reload --port 8000
```

The backend depends on `pyswisseph` for the local real-mode astro engine.

Generation records are stored in JSON with atomic file replacement and stage-aware failure persistence.

Tenant draft and published configs are stored in `backend/data/tenants.json` with the same atomic write pattern. Creator endpoints operate on the default tenant until auth ships.

## Environment

Relevant backend env vars:

- `API_VERSION=0.1.0`
- `AI_PROVIDER=mock|openai`
- `OPENAI_API_KEY=...`
- `PROMPTS_DIR=backend/prompts`
- `EXAMPLES_DIR=backend/examples`
- `GENERATIONS_STORAGE=backend/data/generations.json`
- `DEFAULT_TENANT_ID=demo-tenant`
- `DEFAULT_TENANT_SLUG=demo-astrologer`
- `TENANTS_STORAGE=backend/data/tenants.json`
- `ANALYTICS_STORAGE=backend/data/analytics_events.json`
- `ORDERS_STORAGE=backend/data/orders.json`
- `PAYMENTS_STORAGE=backend/data/payments.json`
- `FINANCE_LEDGER_STORAGE=backend/data/finance_ledger.json`
- `PAYOUT_REQUESTS_STORAGE=backend/data/payout_requests.json`
- `PLATFORM_FEE_RATE=0.20`
- `ROBOKASSA_ENABLED=false`
- `ROBOKASSA_TEST_MODE=true`
- `ROBOKASSA_MERCHANT_LOGIN=`
- `ROBOKASSA_PASSWORD1=`
- `ROBOKASSA_PASSWORD2=`
- `ROBOKASSA_HASH_ALGORITHM=md5`
- `ASTRO_ENGINE_MODE=dev|real`
- `CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001`

## CORS Behavior

The backend enables FastAPI CORS middleware and parses `CORS_ALLOWED_ORIGINS` as a comma-separated list.

- Default local development origins: `http://localhost:3000`, `http://localhost:3001`
- Local Mini App and Creator Panel can call backend routes in API mode without `*`
- Production should set explicit trusted frontend origins and should not rely on wildcard CORS

## Mini App Integration Surface

Current frontend-facing backend routes:

- `POST /api/generate`
- `GET /api/generations/{generation_id}`
- `POST /api/astro/calculate`
- `GET /api/miniapp/readiness`
- `POST /api/analytics/events`

See [docs/MINIAPP_BACKEND_INTEGRATION.md](../docs/MINIAPP_BACKEND_INTEGRATION.md) for request/response examples, frontend env guidance, and API mode usage rules.

## Tests

```bash
cd backend
pip install -e ".[dev]"
python -m pytest
```

## Future API Namespaces

- `/api/miniapp/*` — end-user mini app
- `/api/creator/*` — creator panel
- `/api/admin/*` — internal admin tools
- `/api/webhooks/*` — Telegram and payment webhooks
- `/api/public/*` — public tenant runtime config (no auth)

Planned endpoints and entity contracts are documented in [docs/BACKEND_REQUIREMENTS_FROM_FRONTEND.md](../docs/BACKEND_REQUIREMENTS_FROM_FRONTEND.md). Tenant config endpoints are documented in [docs/TENANT_BACKEND_API.md](../docs/TENANT_BACKEND_API.md). Analytics endpoints are documented in [docs/ANALYTICS_BACKEND_API.md](../docs/ANALYTICS_BACKEND_API.md). Orders/reports endpoints are documented in [docs/ORDERS_REPORTS_BACKEND_API.md](../docs/ORDERS_REPORTS_BACKEND_API.md). Finance endpoints are not implemented yet.

## Current Limitations

- Mock AI provider by default
- JSON file storage only
- Paid pilot smoke: see [docs/PILOT_PAID_SMOKE.md](../docs/PILOT_PAID_SMOKE.md)
- Creator tenant endpoints use default tenant without auth until BE-AUTH-01
- Frontend still uses localStorage / bundled defaults — adapter packages not wired yet
- Frontend PDF generation only; no backend PDF rendering
- Real mode uses a bundled city dictionary only; no external geocoding API
- Chiron is omitted in current real mode because Moshier mode does not provide it without extra Swiss Ephemeris files
- `final_prompt` is still visible in detail responses for backend/dev use and must be restricted before public production exposure
