# Astro Platform

Astro Platform is a monorepo for an astrology product ecosystem:

- **Mini App** (`apps/miniapp`) — mobile-first end-user reading experience (Telegram Mini App foundation)
- **Creator Panel** (`apps/creator-panel`) — creator dashboard with demo data adapters
- **Backend** (`backend/`) — shared Python FastAPI platform API with BE-03 generation lifecycle and persistence hardening
- **API Contracts** (`packages/api-contracts`) — shared TypeScript DTOs and lightweight helpers for frontend/backend alignment

## Monorepo Structure

```
.
├── apps/
│   ├── miniapp/           # @astro/miniapp — Next.js 14
│   └── creator-panel/     # @astro/creator-panel — Next.js 14
├── backend/               # FastAPI platform backend scaffold
├── packages/
│   └── api-contracts/     # @astro/api-contracts
├── docs/                  # Architecture and development guides
└── .github/workflows/     # CI
```

## Current Status

| Component | Status |
|-----------|--------|
| Mini App | Runnable Next.js app with demo/API generation, runtime, and analytics event adapters |
| Creator Panel | Runnable Next.js dashboard; tenant settings/publish, session/permissions, analytics and orders API adapters |
| Backend | Health, generation, tenant draft/publish/runtime, analytics, orders/reports, creator session MVP |
| API Contracts | Shared DTOs including generation, tenant, creator session, analytics, and orders contracts |

## Local Development

Prerequisites: Node 20, pnpm 9.1.2, Python 3.11+

```bash
pnpm install
pnpm dev:miniapp          # http://localhost:3000
pnpm dev:creator-panel    # http://localhost:3001
pnpm dev:backend          # http://localhost:8000
```

See [docs/LOCAL_DEV.md](docs/LOCAL_DEV.md) for details.

For the first full integration smoke (tenant publish → Mini App runtime → generation), see [docs/PILOT_E2E_SMOKE.md](docs/PILOT_E2E_SMOKE.md).

## Backend Generation Foundation

The backend now includes:

- `POST /api/astro/calculate`
- `POST /api/generate`
- `GET /api/generations`
- `GET /api/generations/{generation_id}`
- `GET /api/miniapp/readiness`

BE-03 currently uses:

- a real local astro engine in `ASTRO_ENGINE_MODE=real`
- a deterministic development engine in `ASTRO_ENGINE_MODE=dev`
- a mock AI provider by default
- JSON generation storage with atomic writes and persisted failed records

The real astro engine depends on `pyswisseph`, a bundled local city dictionary, and backend-owned formatted astro blocks for prompt injection.

Frontend PDF generation remains outside the backend. See [docs/BACKEND_GENERATION_PIPELINE.md](docs/BACKEND_GENERATION_PIPELINE.md).
Mini App API-mode integration guidance lives in [docs/MINIAPP_BACKEND_INTEGRATION.md](docs/MINIAPP_BACKEND_INTEGRATION.md).
Backend requirements derived from the finished frontend are documented in [docs/BACKEND_REQUIREMENTS_FROM_FRONTEND.md](docs/BACKEND_REQUIREMENTS_FROM_FRONTEND.md).
Tenant draft/publish/public runtime API details are in [docs/TENANT_BACKEND_API.md](docs/TENANT_BACKEND_API.md). Creator session/permissions MVP is documented in [docs/BACKEND_REQUIREMENTS_FROM_FRONTEND.md](docs/BACKEND_REQUIREMENTS_FROM_FRONTEND.md).

## Checks

```bash
pnpm check                # lint + typecheck + build (turbo)
pnpm --filter @astro/miniapp lint
pnpm --filter @astro/creator-panel lint
pnpm --filter @astro/api-contracts typecheck
cd backend && pip install -e ".[dev]" && python -m pytest
```

## Intentionally Not Implemented

- Higher-precision ephemeris coverage, production AI behavior, auth, payments, Telegram webhook validation
- Database migrations and persistence
- Production deployment claims

See [docs/NEXT_STEPS.md](docs/NEXT_STEPS.md) for the recommended development sequence.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Backend Requirements From Frontend](docs/BACKEND_REQUIREMENTS_FROM_FRONTEND.md)
- [Tenant Backend API](docs/TENANT_BACKEND_API.md)
- [Analytics Backend API](docs/ANALYTICS_BACKEND_API.md)
- [Orders & Reports Backend API](docs/ORDERS_REPORTS_BACKEND_API.md)
- [Payments & Finance Foundation](docs/PAYMENTS_FINANCE_FOUNDATION.md)
- [Robokassa Payment Provider](docs/PAYMENT_PROVIDER_ROBOKASSA.md)
- [Checkout Flow](docs/CHECKOUT_FLOW.md)
- [Paid Pilot Smoke](docs/PILOT_PAID_SMOKE.md)
- [Backend Generation Pipeline](docs/BACKEND_GENERATION_PIPELINE.md)
- [API Boundaries](docs/API_BOUNDARIES.md)
- [Local Development](docs/LOCAL_DEV.md)
- [Pilot E2E Smoke](docs/PILOT_E2E_SMOKE.md)
- [Creator Panel Frontend IA](docs/CREATOR_PANEL_FRONTEND_IA.md)
- [App Builder UX Guide](docs/APP_BUILDER_UX_GUIDE.md)
- [Creator Panel Frontend Roadmap](docs/PANEL_FRONTEND_ROADMAP.md)
- [Pilot Creator Panel QA](docs/PILOT_CREATOR_PANEL_QA.md)
- [Migration Report](docs/MIGRATION_REPORT.md)
- [Agent Rules](AGENTS.md)
