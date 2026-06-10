# Local Development

## Prerequisites

- Node.js 20
- pnpm 9.1.2 (enforced via root `packageManager`)
- Python 3.11+ (3.12 recommended for CI parity)

## Initial Setup

From the monorepo root:

```bash
pnpm install
```

Copy environment template if needed:

```bash
cp .env.example .env
```

App-specific examples also exist:

- `apps/miniapp/.env.example`
- `apps/creator-panel/.env.example`

## Run Services

### Mini App

```bash
pnpm dev:miniapp
```

- URL: http://localhost:3000
- Package: `@astro/miniapp`
- Default: local demo data (`NEXT_PUBLIC_DATA_SOURCE=demo`, localStorage)
- API mode: set `NEXT_PUBLIC_DATA_SOURCE=api` and `NEXT_PUBLIC_API_BASE_URL=http://localhost:8000`, then run the backend

Example `.env.local` for API mode testing:

```bash
NEXT_PUBLIC_DATA_SOURCE=api
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

See [MINIAPP_BACKEND_INTEGRATION.md](MINIAPP_BACKEND_INTEGRATION.md) for adapter details.

### Creator Panel

```bash
pnpm dev:creator-panel
```

- URL: http://localhost:3001
- Package: `@astro/creator-panel`
- Uses demo data adapters by default (`NEXT_PUBLIC_DATA_SOURCE=demo`); no real backend connection yet

### Backend

```bash
pnpm dev:backend
```

- URL: http://localhost:8000
- Health: http://localhost:8000/health
- Status: http://localhost:8000/api/platform/status

Alternative from `backend/`:

```bash
cd backend
pip install -e ".[dev]"
python -m uvicorn app.main:app --reload --port 8000
```

### Docker (optional)

Start Postgres and backend scaffold:

```bash
docker compose up postgres backend
```

Frontend apps are not containerized in this foundation phase.

## Verification Commands

```bash
pnpm --filter @astro/api-contracts typecheck
pnpm --filter @astro/api-contracts build
pnpm --filter @astro/miniapp lint
pnpm --filter @astro/miniapp typecheck
pnpm --filter @astro/miniapp build
pnpm --filter @astro/creator-panel lint
pnpm --filter @astro/creator-panel typecheck
pnpm --filter @astro/creator-panel build
cd backend && pip install -e ".[dev]" && python -m pytest
```

## Port Summary

| Service | Port | Status |
|---------|------|--------|
| Mini App | 3000 | Active |
| Creator Panel | 3001 | Active |
| Backend | 8000 | Active (scaffold) |
| Postgres | 5432 | Docker only |

## Turbo

Run all available dev tasks:

```bash
pnpm dev
```

Turbo skips packages without matching scripts (e.g. api-contracts).
