# Next Steps

Recommended development packages after monorepo foundation migration and creator panel restore.

## 1. Mini App Presentation Cleanup

Polish visual design, themes, cards, buttons, and animations in `apps/miniapp`. Keep structure and flows intact.

## 2. Creator Panel Presentation Mode (RU)

Polish creator panel UI copy and presentation for Russian locale. Keep structure and demo data flow intact.

## 3. Backend API Contract Finalization

Align `packages/api-contracts` with FastAPI Pydantic models and optional OpenAPI export. Define request/response shapes per namespace.

## 4. Backend Tenant/Config Foundation

Implement tenant module, config storage, and `/api/miniapp/config` placeholder endpoints.

## 5. Mini App Backend Adapter

Replace localStorage repositories with API client behind feature flag. Keep demo mode available.

## 6. Creator Panel Backend Adapter

Connect creator panel to `/api/creator/*` endpoints when available. Maintain `NEXT_PUBLIC_DATA_SOURCE=demo` mode.

## 7. Payments and Webhooks

Payment provider integration, webhook handlers in `/api/webhooks/*`, idempotency and signature validation.

## 8. Analytics Persistence

Funnel event ingestion, storage, and creator dashboard queries.

## Priority Recommendation

Start with **#1 Mini App Presentation Cleanup** and **#3 API Contract Finalization** in parallel — they improve product quality and unblock backend development without changing core flows.
