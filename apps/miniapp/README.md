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
| API | `NEXT_PUBLIC_DATA_SOURCE=api` | Calls backend `POST /api/generate` |

Set in `.env.local` (see `.env.example`):

```bash
NEXT_PUBLIC_DATA_SOURCE=demo
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

To test API mode locally, start the backend (`pnpm dev:backend` from repo root) and set `NEXT_PUBLIC_DATA_SOURCE=api`.

See [docs/MINIAPP_BACKEND_INTEGRATION.md](../../docs/MINIAPP_BACKEND_INTEGRATION.md) for mapping rules and limitations.

## Routes

- `/` — Home and product entry
- `/reports` — Product catalog
- `/reports/[productId]` — Product detail
- `/flow/birth-step-1` — Name, gender, language
- `/flow/birth-step-2` — Birth date, time, city
- `/flow/questionnaire` — Main product questionnaire
- `/flow/confirmation` — Review before generation
- `/flow/generation` — Generation loading step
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

## Environment Variables

See `.env.example`.

- `NEXT_PUBLIC_DATA_SOURCE` — `demo` (default) or `api`
- `NEXT_PUBLIC_API_BASE_URL` — backend base URL (default `http://localhost:8000`)
- `NEXT_PUBLIC_APP_URL` — safe for browser
- `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME` — safe for browser
- `TELEGRAM_BOT_TOKEN` — server-only
- `TELEGRAM_WEBHOOK_SECRET` — server-only

## Intentionally Not Implemented

- Payment or checkout (balance top-up shows an honest placeholder)
- Auth providers
- Telegram webhook handling
- Telegram `initData` validation
- Frontend PDF generation (UI shows «PDF будет доступен позже»)
- Creator Panel integration

## Presentation Notes (MINIAPP-PRESENTATION-01)

User-facing copy, empty states, result readability, and honest PDF/payment placeholders were polished without changing the wireframe visual design. Demo and API modes behave as before.
