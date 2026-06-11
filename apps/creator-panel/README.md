# Astro Creator Panel

Frontend foundation for the Creator Panel.

The Creator Panel is a separate frontend dashboard for astrologers, bloggers, and creators who use the astrology Mini App to monetize and understand their audience. In the Astro Platform monorepo it lives at `apps/creator-panel` (`@astro/creator-panel`), separate from `apps/miniapp`, and should remain a separate Vercel project.

## Current Phase

This repository now contains the first working Next.js Creator Panel frontend foundation.

- Next.js App Router, TypeScript, Tailwind CSS, and pnpm are configured.
- Dashboard routes render through a data source resolver that can use demo adapters or API adapters.
- Typed models live in `src/config/types.ts`.
- Demo data lives in `src/config/demoData.ts`.
- No backend, real auth, Telegram bot logic, real payments, or payment SDKs have been implemented.
- A frontend-only auth/access shell provides demo and backend auth modes, session types, and protected dashboard routing placeholders.

The platform backend lives in `backend/` (Python FastAPI) and will own real data, authentication, Telegram validation, analytics persistence, payment provider integration, and financial truth.

## Local Development

Install dependencies and run the app:

From the monorepo root:

```bash
pnpm install
pnpm dev:creator-panel
```

Or from this directory:

```bash
pnpm dev
```

Standard checks:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Data Source Mode

Demo mode is the default:

```bash
NEXT_PUBLIC_DATA_SOURCE=demo
```

To point the frontend at a future backend:

```bash
NEXT_PUBLIC_DATA_SOURCE=api
NEXT_PUBLIC_API_BASE_URL=https://api.example.com
```

If `NEXT_PUBLIC_DATA_SOURCE=api` is set without `NEXT_PUBLIC_API_BASE_URL`, API repositories return a typed configuration error and pages show a backend-not-connected state instead of crashing.

### Tenant Settings Data Source

Tenant settings, publish, and preview-center draft loading use a separate toggle from dashboard analytics/finance data:

```bash
NEXT_PUBLIC_CREATOR_DATA_SOURCE=demo
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

| Mode | Behavior |
|------|----------|
| `demo` (default) | Draft saved to browser localStorage; publish disabled |
| `api` | Draft loaded/saved via `/api/creator/tenant/draft`; publish via `/api/creator/tenant/publish` |

Preview from `/settings` still passes in-memory config through `tenantPreview` (unsaved edits work). Preview center in API mode loads the backend draft on mount.

### Analytics Data Source

The `/analytics` dashboard uses `NEXT_PUBLIC_DATA_SOURCE`:

| Mode | Behavior |
|------|----------|
| `demo` (default) | Local mock snapshot via `getAnalyticsMockSnapshot()` |
| `api` | Fetches `/api/creator/analytics/summary`, `/timeseries`, `/products` and maps to existing UI types |

On API failure, the dashboard shows an error banner and falls back to demo data with a note.

See [docs/ANALYTICS_BACKEND_API.md](../../docs/ANALYTICS_BACKEND_API.md) for event ingestion and aggregation details.

### Orders Data Source

The `/orders` dashboard uses `NEXT_PUBLIC_DATA_SOURCE`:

| Mode | Behavior |
|------|----------|
| `demo` (default) | Local mock snapshot via `getOrdersMockSnapshot()` |
| `api` | Fetches `/api/creator/orders` and maps to existing UI types |

Orders are loaded from backend after checkout (`POST /api/checkout/create`) or legacy generation (`POST /api/generate`). Paid status is set by Robokassa ResultURL or manual payment. See [docs/PILOT_PAID_SMOKE.md](../../docs/PILOT_PAID_SMOKE.md).

See [docs/ORDERS_REPORTS_BACKEND_API.md](../../docs/ORDERS_REPORTS_BACKEND_API.md).

### Finance Data Source

The `/finance` dashboard uses `NEXT_PUBLIC_DATA_SOURCE`:

| Mode | Behavior |
|------|----------|
| `demo` (default) | Local mock snapshot via `getFinanceMockSnapshot()` |
| `api` | Fetches `/api/creator/finance/*` and maps to existing UI types |

See [docs/PAYMENTS_FINANCE_FOUNDATION.md](../../docs/PAYMENTS_FINANCE_FOUNDATION.md).

See [docs/TENANT_BACKEND_API.md](../../docs/TENANT_BACKEND_API.md) for endpoint details and local smoke steps.

### Runtime Data Behavior

Dashboard routes (`/overview`, `/analytics`, `/audience`, `/readings`, `/finance`, `/settings`, `/integration`) export `dynamic = "force-dynamic"` and `revalidate = 0`. This means:

- Dashboard data is fetched at request time, not statically baked at build time.
- API mode is never statically generated, so a real backend is a runtime dependency, not a build dependency.
- `NEXT_PUBLIC_DATA_SOURCE=api` builds succeed even when `NEXT_PUBLIC_API_BASE_URL` is empty or the backend is offline; pages render the backend-not-connected/configuration state at request time.
- Demo mode still renders normally.

The platform backend therefore only needs to be available at runtime, not during `next build`.

Every dashboard page shows a consistent data-source badge in the top bar (`Demo data`, `API data`, or `Backend not connected`).

Public frontend env keys:

- `NEXT_PUBLIC_DATA_SOURCE`
- `NEXT_PUBLIC_CREATOR_DATA_SOURCE`
- `NEXT_PUBLIC_AUTH_MODE`
- `NEXT_PUBLIC_API_BASE_URL`
- `NEXT_PUBLIC_CREATOR_PANEL_URL`
- `NEXT_PUBLIC_AUDIENCE_APP_URL`
- `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME`

Do not put auth tokens, payment provider secrets, webhook secrets, or backend-only credentials in public env variables.

## Auth Mode

Demo auth mode is the default:

```bash
NEXT_PUBLIC_AUTH_MODE=demo
```

To fetch session and permissions from the platform backend:

```bash
NEXT_PUBLIC_AUTH_MODE=backend
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

Backend endpoints: `GET /api/creator/session`, `GET /api/creator/permissions`. Returns a fixed demo creator user until a real auth provider ships.

In demo auth mode, the panel uses a local demo owner session with all target permissions (`view_dashboard`, `edit_settings`, `publish_tenant`, `view_orders`, etc.). In backend auth mode without `NEXT_PUBLIC_API_BASE_URL`, dashboard pages show a backend-auth-not-connected state instead of crashing.

## Branch Model

- `main` is the stable production branch.
- `dev` is the working branch for active development.
- Changes should be committed and pushed to `origin/dev`.
- Never push directly to `main`.

## Routes

The initial Creator Panel navigation includes:

- `/` redirects to `/overview`
- `/login`
- `/logout`
- `/overview`
- `/analytics`
- `/audience`
- `/readings`
- `/finance`
- `/settings`
- `/integration`

Detailed route notes are in [docs/CREATOR_PANEL_ROUTES.md](docs/CREATOR_PANEL_ROUTES.md).

## Demo Data And Adapters

Pages read through `src/features/dataSource.ts`, which resolves repositories from `NEXT_PUBLIC_DATA_SOURCE`.

Demo repositories:

- `src/features/creator/localCreatorRepository.ts`
- `src/features/analytics/localAnalyticsRepository.ts`
- `src/features/finance/localFinanceRepository.ts`
- `src/features/integration/localIntegrationRepository.ts`

API repositories:

- `src/features/creator/apiCreatorRepository.ts`
- `src/features/analytics/apiAnalyticsRepository.ts`
- `src/features/finance/apiFinanceRepository.ts`
- `src/features/integration/apiIntegrationRepository.ts`

DTO contracts and mappers live in `src/features/api`. Local demo adapters return static data from `src/config/demoData.ts`; API adapters expect raw DTO JSON until the backend contract changes.

## Backend Boundary

This app is frontend-only. The platform backend in `backend/` will provide:

- creator profiles
- analytics and funnel metrics
- audience records
- reading performance data
- finance summaries
- payment and payout records
- integration status
- authentication and authorization

Provisional backend contract notes are in [docs/BACKEND_CONTRACT_NOTES.md](docs/BACKEND_CONTRACT_NOTES.md).

## Finance And Payments

Finance and payment data shown by the Creator Panel is display-only until the backend exists. The frontend must not calculate real balances as the source of truth and must not store private payment secrets.

Finance placeholders are documented in [docs/FINANCE_AND_PAYMENTS_MODEL.md](docs/FINANCE_AND_PAYMENTS_MODEL.md).

## Intentionally Not Implemented

- real backend calls
- real authentication providers (NextAuth, Supabase, Clerk, Firebase, Telegram Login Widget, etc.)
- JWT/cookie validation
- token storage in localStorage or cookies
- payment provider integration
- real payouts, refunds, balance calculation, or financial truth
- Telegram bot or webhook logic
- audience Mini App routes
- dashboard constructor or admin super-panel
- real API authentication
- server actions for real data

## Vercel And GitHub Workflow

GitHub Actions is the source of truth for automated checks. Vercel Preview will become the source of truth for visual QA after the frontend exists, but visual QA must not be claimed without human review.

Vercel setup notes are in [docs/VERCEL_SETUP.md](docs/VERCEL_SETUP.md), and remote workflow rules are in [docs/REMOTE_WORKFLOW.md](docs/REMOTE_WORKFLOW.md).
