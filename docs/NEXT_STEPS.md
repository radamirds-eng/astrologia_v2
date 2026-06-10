# Next Steps

Recommended development packages after monorepo foundation migration and creator panel restore.

## 1. Mini App Presentation Cleanup

**Status: implemented (MINIAPP-PRESENTATION-01).** User-facing copy, empty states, result readability, and honest PDF/payment placeholders polished without redesign.

## 2. Creator Panel Presentation Mode (RU)

Polish creator panel UI copy and presentation for Russian locale. Keep structure and demo data flow intact.

## 3. FE-MINIAPP-API-01 — Mini App API Adapter

**Status: implemented.** Mini App supports `NEXT_PUBLIC_DATA_SOURCE=demo|api`. Demo mode preserves local mock generation; API mode calls `POST /api/generate` through `apps/miniapp/src/features/api/`. Creator Panel is not part of this package.

## 4. Astro Precision and Ephemeris Data

Improve the real astro engine with bundled Swiss Ephemeris data files where needed, expand additional points such as Chiron, and harden fallback behavior for edge-case house calculations.

## 5. Backend API Contract Finalization

Continue aligning `packages/api-contracts` with FastAPI Pydantic models and optional OpenAPI export as more namespaces ship.

## 6. BE-05 — Tenant/Product Config Foundation

Implement tenant module, config storage, and `/api/miniapp/config` placeholder endpoints.

## 7. Creator Panel Backend Adapter

Connect creator panel to `/api/creator/*` endpoints when available. Maintain `NEXT_PUBLIC_DATA_SOURCE=demo` mode.

## 8. Payments and Webhooks

Payment provider integration, webhook handlers in `/api/webhooks/*`, idempotency and signature validation.

## 9. Analytics Persistence

Funnel event ingestion, storage, and creator dashboard queries.

## Priority Recommendation

Continue with **#2 Creator Panel Presentation Mode (RU)** or **#7 Creator Panel Backend Adapter**, depending on product priority.
