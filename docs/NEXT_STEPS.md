# Next Steps

Recommended development packages after monorepo foundation migration and creator panel restore.

## 1. Mini App Presentation Cleanup

Polish visual design, themes, cards, buttons, and animations in `apps/miniapp`. Keep structure and flows intact.

## 2. Creator Panel Presentation Mode (RU)

Polish creator panel UI copy and presentation for Russian locale. Keep structure and demo data flow intact.

## 3. Astro Precision and Ephemeris Data (BE-03)

Improve the real astro engine with bundled Swiss Ephemeris data files where needed, expand additional points such as Chiron, and harden fallback behavior for edge-case house calculations.

## 4. Backend API Contract Finalization

Continue aligning `packages/api-contracts` with FastAPI Pydantic models and optional OpenAPI export as more namespaces ship.

## 5. Backend Tenant/Config Foundation

Implement tenant module, config storage, and `/api/miniapp/config` placeholder endpoints.

## 6. Mini App Backend Adapter

Replace localStorage repositories with API client behind feature flag. Keep demo mode available.

## 7. Creator Panel Backend Adapter

Connect creator panel to `/api/creator/*` endpoints when available. Maintain `NEXT_PUBLIC_DATA_SOURCE=demo` mode.

## 8. Payments and Webhooks

Payment provider integration, webhook handlers in `/api/webhooks/*`, idempotency and signature validation.

## 9. Analytics Persistence

Funnel event ingestion, storage, and creator dashboard queries.

## Priority Recommendation

Start with **#3 Astro Precision and Ephemeris Data (BE-03)** next, because BE-02 now establishes the real local calculation seam, but still needs bundled ephemeris data to broaden object coverage and reduce documented limitations.
