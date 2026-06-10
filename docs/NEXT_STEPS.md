# Next Steps

Recommended development packages after monorepo foundation migration and creator panel restore.

## 1. Mini App Presentation Cleanup

Polish visual design, themes, cards, buttons, and animations in `apps/miniapp`. Keep structure and flows intact.

## 2. Creator Panel Presentation Mode (RU)

Polish creator panel UI copy and presentation for Russian locale. Keep structure and demo data flow intact.

## 3. Mini App API Adapter Contract + Backend Integration Readiness (BE-04)

Prepare the backend-facing Mini App integration seam around the stabilized generation response, retrieval endpoints, and DTO contracts without changing the frontend UI itself.

## 4. Astro Precision and Ephemeris Data

Improve the real astro engine with bundled Swiss Ephemeris data files where needed, expand additional points such as Chiron, and harden fallback behavior for edge-case house calculations.

## 5. Backend API Contract Finalization

Continue aligning `packages/api-contracts` with FastAPI Pydantic models and optional OpenAPI export as more namespaces ship.

## 6. Backend Tenant/Config Foundation

Implement tenant module, config storage, and `/api/miniapp/config` placeholder endpoints.

## 7. Mini App Backend Adapter

Replace localStorage repositories with API client behind feature flag. Keep demo mode available.

## 8. Creator Panel Backend Adapter

Connect creator panel to `/api/creator/*` endpoints when available. Maintain `NEXT_PUBLIC_DATA_SOURCE=demo` mode.

## 9. Payments and Webhooks

Payment provider integration, webhook handlers in `/api/webhooks/*`, idempotency and signature validation.

## 10. Analytics Persistence

Funnel event ingestion, storage, and creator dashboard queries.

## Priority Recommendation

Start with **#3 Mini App API Adapter Contract + Backend Integration Readiness (BE-04)** next, because BE-03 stabilizes the generation response shape, list/detail endpoints, and failure persistence that the Mini App adapter will consume.
