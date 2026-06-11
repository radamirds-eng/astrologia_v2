# Astro Reading App

Astro Reading App is a mobile-first astrology reading app where a user chooses a report product, enters birth data, receives a personal reading, saves it, and can return to it later.

## Local Development

From the monorepo root:

```bash
pnpm install
pnpm dev:miniapp
```

Or from this package:

```bash
pnpm dev
```

Checks:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Data Source Modes

| Mode | Env | Behavior |
|------|-----|----------|
| Demo (default) | `NEXT_PUBLIC_DATA_SOURCE=demo` or unset | Local mock generation via localStorage; no backend calls |
| API | `NEXT_PUBLIC_DATA_SOURCE=api` | Free products: `POST /api/generate`. Paid products: checkout flow via `/api/checkout/*` + Robokassa |

## Runtime Source Modes

| Mode | Env | Behavior |
|------|-----|----------|
| Demo (default) | `NEXT_PUBLIC_RUNTIME_SOURCE=demo` or unset | Local/default tenant config; preview via `tenantPreview` still works |
| API | `NEXT_PUBLIC_RUNTIME_SOURCE=api` | Loads published tenant config from `GET /api/public/tenants/{slug}/runtime` |

Runtime and generation sources are independent. Example: backend runtime + demo generation, or both on API.

## Analytics Source Modes

| Mode | Env | Behavior |
|------|-----|----------|
| Demo (default) | `NEXT_PUBLIC_ANALYTICS_SOURCE=demo` or unset | No analytics backend calls |
| API | `NEXT_PUBLIC_ANALYTICS_SOURCE=api` | Sends P0 events to `POST /api/analytics/events` (fire-and-forget) |

P0 events: `app_open`, `product_view`, `form_start`, `form_submit`, `payment_started`, `payment_completed`, `report_generated`. Analytics failures never block user flows.

Paid checkout (API mode): confirmation → Robokassa → `/payment/success` (poll status) → generate. See [docs/CHECKOUT_FLOW.md](../../docs/CHECKOUT_FLOW.md) and [docs/PILOT_PAID_SMOKE.md](../../docs/PILOT_PAID_SMOKE.md).

See [docs/ANALYTICS_BACKEND_API.md](../../docs/ANALYTICS_BACKEND_API.md).

Set in `.env.local` (see `.env.example`):

```bash
NEXT_PUBLIC_DATA_SOURCE=demo
NEXT_PUBLIC_RUNTIME_SOURCE=demo
NEXT_PUBLIC_ANALYTICS_SOURCE=demo
NEXT_PUBLIC_TENANT_SLUG=demo-astrologer
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

To test API runtime locally, publish the default tenant on the backend (see [docs/TENANT_BACKEND_API.md](../../docs/TENANT_BACKEND_API.md)), then set `NEXT_PUBLIC_RUNTIME_SOURCE=api`.

To test API generation locally, start the backend (`pnpm dev:backend` from repo root) and set `NEXT_PUBLIC_DATA_SOURCE=api`.

See [docs/MINIAPP_BACKEND_INTEGRATION.md](../../docs/MINIAPP_BACKEND_INTEGRATION.md) for mapping rules and limitations.

## Routes

- `/` — Home and product entry
- `/reports` — Product catalog
- `/reports/[productId]` — Product detail
- `/flow/birth-step-1` — Name, gender, language
- `/flow/birth-step-2` — Birth date, time, city
- `/flow/questionnaire` — Main product questionnaire
- `/flow/confirmation` — Review before generation or paid checkout
- `/flow/generation` — Generation loading step (free/demo)
- `/payment/success` — Post-payment status poll + generate CTA
- `/payment/fail` — Payment failure return path
- `/reports/result/[reportId]` — Report result
- `/my-reports` — Saved reports
- `/profile` — Profile shell
- `/balance` — Balance demo shell

Legacy `/reading/*` routes redirect to the current report flow.

## Products

Product IDs match the backend contract (`ProductType`):

- `free` — Бесплатный разбор
- `low_ticket_personal_growth` — Личность и потенциал
- `low_ticket_money` — Деньги и карьера
- `low_ticket_relationships` — Отношения
- `main_product` — Полный персональный разбор

## Demo Mode Behavior

In demo mode, `createGeneratedReport()` builds reports from static product content in localStorage. No backend connection is required.

## API Mode Behavior

In API mode, the adapter in `src/features/api/` maps the form draft to `GenerateRequest`, calls the backend, and maps `GenerateResponse` into the existing `MiniAppReport` view model. Failed API calls show a controlled Russian error on the generation screen — they do not fall back to fake astrology.

## Runtime API Mode Behavior

In API runtime mode, `RuntimeProvider` loads published tenant config from the backend before rendering the app shell. Priority order:

1. Valid `tenantPreview` query param or stored preview payload (Creator Panel preview)
2. Public runtime API when `NEXT_PUBLIC_RUNTIME_SOURCE=api`
3. Local default tenant config in demo mode

If the backend runtime is unavailable or not published, the Mini App shows a controlled Russian unavailable screen. It does not silently substitute the default config as if the API load succeeded.

Implementation lives in `src/features/miniapp/runtimeProvider.tsx`, `runtimeSource.ts`, and `src/features/api/publicRuntimeApi.ts`.

## Environment Variables

See `.env.example`.

- `NEXT_PUBLIC_DATA_SOURCE` — `demo` (default) or `api` (generation)
- `NEXT_PUBLIC_RUNTIME_SOURCE` — `demo` (default) or `api` (tenant branding/products/design)
- `NEXT_PUBLIC_TENANT_SLUG` — public runtime slug (default `demo-astrologer`)
- `NEXT_PUBLIC_API_BASE_URL` — backend base URL (default `http://localhost:8000`)
- `NEXT_PUBLIC_APP_URL` — safe for browser
- `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME` — safe for browser
- `TELEGRAM_BOT_TOKEN` — server-only
- `TELEGRAM_WEBHOOK_SECRET` — server-only

## Intentionally Not Implemented

- Payment or checkout (balance top-up shows an honest placeholder; Robokassa backend exists — Mini App checkout wiring is **CHECKOUT-FLOW-01**)
- Auth providers
- Telegram webhook handling
- Telegram `initData` validation
- Frontend PDF generation (UI shows «PDF будет доступен позже»)
- Creator Panel integration

## Presentation Notes (MINIAPP-PRESENTATION-01)

User-facing copy, empty states, result readability, and honest PDF/payment placeholders were polished without changing the wireframe visual design. Demo and API modes behave as before.
