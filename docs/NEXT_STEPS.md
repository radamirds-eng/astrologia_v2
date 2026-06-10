# Next Steps

Recommended development packages after monorepo foundation migration and creator panel restore.

## 1. Mini App Presentation Cleanup

**Status: implemented (MINIAPP-PRESENTATION-01).** User-facing copy, empty states, result readability, and honest PDF/payment placeholders polished without redesign.

## 2. Backend Requirements From Finished Frontend

**Status: implemented (BACKEND-FE-CONTRACTS-01).** Backend contract documentation derived from finished frontend mock/local behavior. See [BACKEND_REQUIREMENTS_FROM_FRONTEND.md](./BACKEND_REQUIREMENTS_FROM_FRONTEND.md).

## 3. FE-MINIAPP-API-01 — Mini App API Adapter

**Status: implemented.** Mini App supports `NEXT_PUBLIC_DATA_SOURCE=demo|api`. Demo mode preserves local mock generation; API mode calls `POST /api/generate` through `apps/miniapp/src/features/api/`. Creator Panel is not part of this package.

## 4. BE-TENANT-01 — Tenant Draft Persistence + Public Runtime Config

**Status: implemented.** Backend JSON persistence for tenant draft config, publish validation, and public runtime config. Creator routes operate on the default tenant without auth until BE-AUTH-01. See [TENANT_BACKEND_API.md](./TENANT_BACKEND_API.md).

## 5. Backend Implementation Sequence

Recommended order after tenant backend:

1. **BE-AUTH-01** — Creator Session + Roles/Permissions
2. **FE-CREATOR-BE-01** — Creator Panel Backend Adapter
3. **FE-MINIAPP-RUNTIME-01** — Mini App Public Runtime Config Adapter
4. **BE-ANALYTICS-01** — Analytics Event Ingestion + Summary API
5. **BE-ORDERS-01** — Orders/Reports Backend
6. **BE-FINANCE-01** — Payments/Finance/Payout Ledger
7. **PILOT-SMOKE-01** — End-to-End Pilot Smoke Test

## 6. Creator Panel Presentation Mode (RU)

Polish creator panel UI copy and presentation for Russian locale. Keep structure and demo data flow intact.

## 7. Astro Precision and Ephemeris Data

Improve the real astro engine with bundled Swiss Ephemeris data files where needed, expand additional points such as Chiron, and harden fallback behavior for edge-case house calculations.

## 8. Backend API Contract Finalization

Continue aligning `packages/api-contracts` with FastAPI Pydantic models and optional OpenAPI export as more namespaces ship.

## Priority Recommendation

Continue with **FE-CREATOR-BE-01** (Creator Panel settings/publish backend adapter) as the next integration package, followed by **FE-MINIAPP-RUNTIME-01**.
