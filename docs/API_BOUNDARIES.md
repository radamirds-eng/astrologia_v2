# API Boundaries

This document defines API responsibility boundaries between frontend clients and the platform backend.

## Why Backend Is Not Inside the Panel

The Creator Panel is a frontend dashboard. It must not host backend logic, payment secrets, or database access. All real data flows through the platform backend in `backend/`, which also serves the miniapp, webhooks, and future admin tools.

```
apps/miniapp          →  backend/
apps/creator-panel   →  backend/
future admin panel   →  backend/
telegram webhooks    →  backend/
payment webhooks     →  backend/
```

## Mini App API (`/api/miniapp/*`)

**Responsibilities (future):**

- Tenant and launch configuration for Telegram/web entry
- End-user profile and birth data (with consent)
- Reading request submission and status
- Reading result retrieval and saved readings
- Payment initiation status (not payment secrets)

**Not mini app responsibilities:**

- Creator analytics
- Payout balances
- Admin operations

## Creator Panel API (`/api/creator/*`)

**Responsibilities (future):**

- Creator profile and settings
- Dashboard and funnel analytics
- Audience user lists (aggregated, privacy-safe)
- Reading performance by mode
- Finance summaries (display-only from backend truth)
- Integration status (bot, miniapp URL, webhooks)

**Not creator panel responsibilities:**

- End-user reading generation logic
- Payment provider secrets
- Direct database access from browser

## Admin API (`/api/admin/*`) — Future

**Responsibilities (future):**

- Cross-tenant operator views
- Creator onboarding and moderation
- Platform configuration

## Webhooks (`/api/webhooks/*`) — Future

**Responsibilities (future):**

- Telegram bot updates
- Payment provider callbacks
- Signature validation and idempotency

Webhook endpoints belong on the backend only. Frontend apps must never receive provider webhooks directly.

## Contract Package

`packages/api-contracts` provides preliminary TypeScript types:

- `shared.ts` — envelopes, IDs, reading modes
- `miniapp.ts` — tenant config, readings, payment status
- `creator.ts` — profile, dashboard, finance, integration

These are placeholders until OpenAPI schemas are finalized alongside backend implementation.

## Current Limitations

- No real API endpoints exist beyond health checks
- Mini app uses localStorage demo adapters
- Creator panel uses demo adapters; API client mode is prepared but not connected to real endpoints
- Platform backend direction is Python FastAPI in `backend/`
