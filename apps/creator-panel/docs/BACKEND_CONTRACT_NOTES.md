# Backend Contract Notes

All contracts in this document are provisional. The platform backend in `backend/` (Python FastAPI) is the source of truth for real data, authentication, Telegram validation, analytics, payment state, finance state, and persistence.

The frontend currently starts with local demo adapters, then integrates with these contracts only after backend scope is confirmed.

## Current Frontend Adapter Boundary

The Creator Panel frontend includes local repositories under `src/features/**/local*Repository.ts` and API repositories under `src/features/**/api*Repository.ts`.
Pages import repositories from `src/features/dataSource.ts`, not from demo data directly.
Local repositories return typed demo data from `src/config/demoData.ts` and should be treated as non-authoritative placeholders matching the provisional contract shapes.

## Frontend API Adapter Expectations

Public env variables:

- `NEXT_PUBLIC_DATA_SOURCE`: `demo` or `api`; defaults to `demo`.
- `NEXT_PUBLIC_AUTH_MODE`: `demo` or `backend`; defaults to `demo`.
- `NEXT_PUBLIC_API_BASE_URL`: required only when `NEXT_PUBLIC_DATA_SOURCE=api` or when backend auth mode needs session endpoints.
- `NEXT_PUBLIC_CREATOR_PANEL_URL`: optional public Creator Panel URL.
- `NEXT_PUBLIC_AUDIENCE_APP_URL`: optional public audience Mini App URL.
- `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME`: optional public bot username.

No private auth, payment, provider, webhook, or backend secrets may be exposed through frontend public env.

When `NEXT_PUBLIC_DATA_SOURCE=api`, API adapters join `NEXT_PUBLIC_API_BASE_URL` with endpoint paths. If the base URL is missing, adapters return a typed `configuration_error` result; pages render a backend-not-connected state.

`NEXT_PUBLIC_DATA_SOURCE=api` requires `NEXT_PUBLIC_API_BASE_URL`. Without it, every API repository returns a `configuration_error` and the UI shows a user-friendly "Backend API is not configured" message with a "Set NEXT_PUBLIC_API_BASE_URL" hint. The underlying error `type` and `status` are still surfaced for debugging, but raw stack traces are never rendered.

## Runtime vs Build Dependency

Dashboard pages are dynamic. They export `dynamic = "force-dynamic"` and `revalidate = 0`, so:

- API mode is never statically generated; dashboard data is always fetched at request time.
- The platform backend is a runtime dependency only. `next build` must not call or require the backend.
- `NEXT_PUBLIC_DATA_SOURCE=api` builds succeed even when `NEXT_PUBLIC_API_BASE_URL` is empty or the backend is unavailable; the backend-not-connected/configuration state renders at request time.
- Demo mode continues to render normally.

Current response shape decision: the frontend API adapter expects raw DTOs for now. A future backend envelope such as `{ success, data, error }` can be adopted later by updating `src/lib/apiClient.ts` or API repository mapping, without rewriting pages.

Endpoints used by PANEL-PR-2:

- `GET /v1/creator/me`
- `GET /v1/creator/overview?period=`
- `GET /v1/creator/analytics/funnel?from=&to=&period=`
- `GET /v1/creator/analytics/events?period=&limit=`
- `GET /v1/creator/audience?period=&source=&status=&query=&cursor=&limit=`
- `GET /v1/creator/readings/modes?period=`
- `GET /v1/creator/finance/summary?period=`
- `GET /v1/creator/finance/payments?period=&status=&cursor=&limit=`
- `GET /v1/creator/finance/payouts?period=&status=&cursor=&limit=`
- `GET /v1/creator/integration`

Query params:

- `period`: current shared date range key, such as `today`, `7d`, `30d`, or `90d`.
- `from` / `to`: future absolute range params for backend analytics windows.
- `source`: audience source filter, such as `telegram`, `web`, or `unknown`.
- `status`: audience, payment, or payout status filter depending on endpoint.
- `query`: audience text search.
- `cursor`: pagination cursor.
- `limit`: page size.

## Auth

Auth is future-only. The exact auth method is pending backend decision.

## Creator Auth Contract

The frontend auth shell resolves sessions from `src/features/auth/sessionResolver.ts`:

- `NEXT_PUBLIC_AUTH_MODE=demo` uses a local demo owner session.
- `NEXT_PUBLIC_AUTH_MODE=backend` uses `apiAuthRepository` and expects backend session endpoints.

Future endpoints:

- `GET /v1/creator/session`
- `POST /v1/creator/login`
- `POST /v1/creator/logout`
- `GET /v1/creator/permissions`

Expected session DTO fields:

- `status`: `demo`, `authenticated`, `unauthenticated`, `expired`, or `backend_not_connected`
- `creatorId`
- `displayName`
- `email`
- `role`: `owner`, `manager`, `analyst`, or `support`
- `permissions`: array of permission keys such as `view_overview`, `view_analytics`, `view_audience`, `view_readings`, `view_finance`, `manage_settings`, `manage_integration`
- `issuedAt`
- `expiresAt`
- `source`: `demo` or `backend`

The frontend API client supports optional `Authorization` bearer headers for future backend auth, but real token acquisition and storage are out of scope. No auth tokens or secrets may be placed in public frontend env.

Unresolved auth decisions:

- cookie session vs bearer token
- Telegram creator login vs email login
- invite-based creator access
- refresh/session expiry handling
- server-side validation ownership

Dashboard pages are dynamic and treat backend auth as a runtime dependency. Backend auth mode without `NEXT_PUBLIC_API_BASE_URL` must not crash builds or pages; the UI shows a backend-auth-not-connected state at request time.

## Creator

- `GET /v1/creator/me`
- `PATCH /v1/creator/me`

## Overview

- `GET /v1/creator/overview?period=7d`

## Analytics

- `GET /v1/creator/analytics/funnel?from=&to=`
- `GET /v1/creator/analytics/events?from=&to=`

## Audience

- `GET /v1/creator/audience?cursor=&limit=`
- `GET /v1/creator/audience/{userId}`

## Readings

- `GET /v1/creator/readings/modes`
- `GET /v1/creator/readings/recent`

## Finance

- `GET /v1/creator/finance/summary`
- `GET /v1/creator/finance/payments`
- `GET /v1/creator/finance/payouts`

## Integration

- `GET /v1/creator/integration`
- `PATCH /v1/creator/integration`

## Implementation Notes

- The frontend must not treat demo data as backend truth.
- The frontend must not calculate real balances as the source of truth.
- Payment and payout state must come from the backend.
- Private secrets must remain backend-only.
