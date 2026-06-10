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

**Current readiness endpoint (implemented now):**

- `GET /api/miniapp/readiness` returns a lightweight backend capability snapshot for frontend API mode checks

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

## Generation Foundation API

BE-03 and BE-04 keep the backend-only product generation foundation, upgrade astrology calculation, stabilize generation persistence, and prepare the Mini App adapter seam:

- `POST /api/astro/calculate` performs contract-shaped astro calculation through either the dev engine or the local real engine
- `POST /api/generate` validates product requests, builds prompts, calls the configured AI provider, persists lifecycle states, and returns frontend PDF inputs
- `GET /api/generations` returns lightweight generation records for operational/debugging views
- `GET /api/generations/{generation_id}` retrieves the full saved generation record from JSON storage
- `GET /api/miniapp/readiness` exposes a safe public readiness check without running AI or astro calculations

Current frontend-facing routes to document and stabilize now:

- `POST /api/generate`
- `GET /api/generations/{generation_id}`
- `POST /api/astro/calculate`
- `GET /api/miniapp/readiness`

The generation backend is responsible for prompt selection, questionnaire formatting, astro block injection, lifecycle persistence, and failed-record storage. The frontend is responsible for PDF rendering.

## Contract Package

`packages/api-contracts` provides preliminary TypeScript types:

- `shared.ts` — envelopes, IDs, reading modes
- `miniapp.ts` — tenant config, readings, payment status
- `creator.ts` — profile, dashboard, finance, integration
- `generation.ts` — product generation DTOs aligned with the FastAPI backend foundation

These DTOs now include structured astro arrays, formatted astro blocks, object-based questionnaire answers, explicit generation statuses, error persistence, and list/detail record shapes.
They also export product/status constants plus lightweight adapter helpers for future Mini App API mode.

## Current Limitations

- Product generation uses JSON storage and supports `ASTRO_ENGINE_MODE=dev|real`
- Real mode uses a bundled city dictionary and local Swiss Ephemeris calculations
- Chiron is currently omitted in real mode unless additional ephemeris files are bundled locally
- `GET /api/generations/{generation_id}` currently exposes `final_prompt` for backend/dev workflows only and will need role-based restriction later
- Mini app uses localStorage demo adapters
- Creator panel uses demo adapters; API client mode is prepared but not connected to real endpoints
- Platform backend direction is Python FastAPI in `backend/`
- Frontend PDF generation remains outside the backend
- CORS is explicitly configured through `CORS_ALLOWED_ORIGINS`; production must set a trusted origin list rather than `*`
