# Next Steps

Recommended development packages after monorepo foundation migration and creator panel restore.

## 1. Mini App Presentation Cleanup

Polish visual design, themes, cards, buttons, and animations in `apps/miniapp`. Keep structure and flows intact.

## 2. Creator Panel Presentation Mode (RU)

Polish creator panel UI copy and presentation for Russian locale. Keep structure and demo data flow intact.

## 3. FE-MINIAPP-API-01 — Mini App API Adapter

Replace Mini App demo/localStorage repositories with an API client adapter behind `NEXT_PUBLIC_DATA_SOURCE=api`, using the stabilized BE-04 backend surface without changing product flows.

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

Start with **#3 FE-MINIAPP-API-01 — Mini App API Adapter** next, because BE-04 stabilizes CORS, readiness checks, request examples, and the frontend-facing generation contract without requiring UI rewrites first.
