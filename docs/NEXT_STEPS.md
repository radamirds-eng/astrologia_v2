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

## 5. FE-MINIAPP-RUNTIME-01 — Mini App Public Runtime Config Adapter

**Status: implemented.** Mini App supports `NEXT_PUBLIC_RUNTIME_SOURCE=demo|api`. Demo mode preserves local/default runtime; preview via `tenantPreview` keeps priority; API mode loads published config from `GET /api/public/tenants/{slug}/runtime`. See [MINIAPP_BACKEND_INTEGRATION.md](./MINIAPP_BACKEND_INTEGRATION.md).

## 6. FE-CREATOR-BE-01 — Creator Panel Settings/Publish Backend Adapter

**Status: implemented.** Creator Panel supports `NEXT_PUBLIC_CREATOR_DATA_SOURCE=demo|api` for tenant settings load/save/publish. Demo mode preserves localStorage draft behavior; API mode calls `/api/creator/tenant/*`. Preview via `tenantPreview` is unchanged. Analytics/finance pages still use `NEXT_PUBLIC_DATA_SOURCE`. See [TENANT_BACKEND_API.md](./TENANT_BACKEND_API.md).

## 7. PILOT-E2E-01 — Tenant Runtime + Generation Smoke

**Status: implemented.** End-to-end runbook and backend curl smoke script for Creator Panel publish → Mini App runtime → generation. See [PILOT_E2E_SMOKE.md](./PILOT_E2E_SMOKE.md).

## 8. Backend Implementation Sequence

Recommended order after pilot E2E smoke:

1. **AUTH-CREATOR-01** — Creator Session + Permissions + Frontend Permission Alignment
2. **BE-ANALYTICS-01** — Analytics Event Ingestion + Summary API
3. **BE-ORDERS-01** — Orders/Reports Backend
4. **BE-FINANCE-01** — Payments/Finance/Payout Ledger

## 9. Creator Panel Presentation Mode (RU)

Polish creator panel UI copy and presentation for Russian locale. Keep structure and demo data flow intact.

## 10. Astro Precision and Ephemeris Data

Improve the real astro engine with bundled Swiss Ephemeris data files where needed, expand additional points such as Chiron, and harden fallback behavior for edge-case house calculations.

## 11. Backend API Contract Finalization

Continue aligning `packages/api-contracts` with FastAPI Pydantic models and optional OpenAPI export as more namespaces ship.

## Priority Recommendation

Continue with **AUTH-CREATOR-01** (creator session + permissions + frontend permission alignment) as the next integration package.
