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

## 8. AUTH-CREATOR-01 — Creator Session + Permissions Alignment

**Status: implemented.** Backend MVP session endpoints (`GET /api/creator/session`, `GET /api/creator/permissions`) and Creator Panel permission alignment with target keys including dedicated `view_orders` for `/orders`. Demo auth mode preserved; API session via `NEXT_PUBLIC_AUTH_MODE=backend`.

## 9. ANALYTICS-01 — Analytics Ingestion + Mini App Events + Creator Adapter

**Status: implemented.** Backend event ingestion (`POST /api/analytics/events`), creator analytics GET endpoints, Mini App P0 event emission (`NEXT_PUBLIC_ANALYTICS_SOURCE=api`), and Creator Panel `/analytics` API mode via `NEXT_PUBLIC_DATA_SOURCE=api`. Demo modes preserved on both clients. See [ANALYTICS_BACKEND_API.md](./ANALYTICS_BACKEND_API.md).

## 10. ORDERS-REPORTS-01 — Orders/Reports Backend + Creator Orders Adapter

**Status: implemented.** Orders JSON storage, automatic order creation from successful `POST /api/generate`, creator orders/reports GET endpoints, and Creator Panel `/orders` API mode via `NEXT_PUBLIC_DATA_SOURCE=api`. See [ORDERS_REPORTS_BACKEND_API.md](./ORDERS_REPORTS_BACKEND_API.md).

## 11. PAYMENTS-FINANCE-FOUNDATION-01 — Payments Foundation + Finance Ledger + Creator Finance Adapter

**Status: implemented.** Manual/mock payments (`manual_mock` provider), finance ledger, payout request MVP, creator finance GET/POST endpoints, and Creator Panel `/finance` API mode via `NEXT_PUBLIC_DATA_SOURCE=api`. Demo modes preserved. See [PAYMENTS_FINANCE_FOUNDATION.md](./PAYMENTS_FINANCE_FOUNDATION.md).

## 12. PAYMENT-PROVIDER-01 — Robokassa Payment Provider Integration

**Status: implemented.** Robokassa payment URL creation, ResultURL signature verification, Success/Fail redirect ack endpoints, shared payment finalization with finance ledger. See [PAYMENT_PROVIDER_ROBOKASSA.md](./PAYMENT_PROVIDER_ROBOKASSA.md).

## 13. CHECKOUT-FLOW-01 — Mini App Paid Checkout Before Generation

**Status: implemented.** Checkout endpoints (`/api/checkout/*`), order-before-generation with Robokassa, Mini App confirmation redirect + payment success/fail pages with status polling. Free/demo generation unchanged. See [CHECKOUT_FLOW.md](./CHECKOUT_FLOW.md).

## 14. PILOT-PAID-01 — Paid Pilot Smoke + Robokassa Hardening

**Status: implemented.** Paid pilot runbook, hardened smoke script with verbose checkout path, edge-case tests, Mini App payment UX hardening, Creator Panel paid-order notes. See [PILOT_PAID_SMOKE.md](./PILOT_PAID_SMOKE.md).

## 15. Backend Implementation Sequence

Recommended order after paid pilot hardening:

1. **PILOT-RELEASE-01** — Production Readiness / Deployment Env / Pilot Launch Checklist

## 16. Creator Panel Presentation Mode (RU)

Polish creator panel UI copy and presentation for Russian locale. Keep structure and demo data flow intact.

## 17. Astro Precision and Ephemeris Data

Improve the real astro engine with bundled Swiss Ephemeris data files where needed, expand additional points such as Chiron, and harden fallback behavior for edge-case house calculations.

## 18. Backend API Contract Finalization

Continue aligning `packages/api-contracts` with FastAPI Pydantic models and optional OpenAPI export as more namespaces ship.

## Priority Recommendation

Continue with **PILOT-RELEASE-01** (production readiness / pilot launch checklist) as the next integration package.
