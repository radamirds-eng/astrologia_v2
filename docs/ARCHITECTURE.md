# Architecture

## Overview

Astro Platform uses a **single platform backend** with **multiple frontend clients**. The backend is a modular monolith in Python (FastAPI), not embedded inside any frontend app.

```mermaid
flowchart LR
  miniapp[MiniApp] --> backend[PlatformBackend]
  creator[CreatorPanel] --> backend
  admin[AdminPanel_future] --> backend
  telegram[TelegramWebhooks] --> backend
  payments[PaymentWebhooks] --> backend
  contracts[ApiContracts] -.-> miniapp
  contracts -.-> creator
  contracts -.-> backend
```

## Frontend Clients

| Client | Location | Purpose |
|--------|----------|---------|
| Mini App | `apps/miniapp` | End-user astrology readings via web/Telegram |
| Creator Panel | `apps/creator-panel` | Creator dashboard for audience and finance metrics |
| Admin Panel | future | Internal operator tools |

Each client is a separate deployable frontend. They share no UI code but may share TypeScript contracts from `packages/api-contracts`.

## Platform Backend

Location: `backend/`

The backend is responsible for:

- Tenant configuration and isolation
- User and creator accounts
- Reading generation and persistence
- Payments and payouts
- Analytics and funnel events
- Telegram bot integration and webhook validation

Current status: scaffold only. Health endpoints exist; modules and API namespaces are placeholders.

## Modular Monolith

The backend is organized as a modular monolith:

```
backend/app/
├── api/           # HTTP routers by client namespace
├── core/          # Config, database (future)
└── modules/       # Domain logic: tenants, users, readings, payments, analytics, telegram
```

This allows clear boundaries without premature microservice split.

## API Namespaces

| Namespace | Client | Status |
|-----------|--------|--------|
| `/api/miniapp/*` | Mini App | Planned |
| `/api/creator/*` | Creator Panel | Planned |
| `/api/admin/*` | Admin Panel | Future |
| `/api/webhooks/*` | External services | Future |

Health endpoints (implemented):

- `GET /health`
- `GET /api/platform/status`

## Shared Contracts

`packages/api-contracts` holds TypeScript DTO placeholders aligned with future API boundaries. Frontend apps are not required to import them yet.

## What Is Not Implemented

- Database connections and migrations
- Authentication and authorization
- Real payment processing
- Telegram `initData` validation
- Report generation pipelines
- Analytics persistence
