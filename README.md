# Astro Platform

Astro Platform is a monorepo for an astrology product ecosystem:

- **Mini App** (`apps/miniapp`) — mobile-first end-user reading experience (Telegram Mini App foundation)
- **Creator Panel** (`apps/creator-panel`) — creator dashboard with demo data adapters
- **Backend** (`backend/`) — shared Python FastAPI platform API (scaffold only)
- **API Contracts** (`packages/api-contracts`) — shared TypeScript DTO placeholders

## Monorepo Structure

```
.
├── apps/
│   ├── miniapp/           # @astro/miniapp — Next.js 14
│   └── creator-panel/     # @astro/creator-panel — Next.js 14
├── backend/               # FastAPI platform backend scaffold
├── packages/
│   └── api-contracts/     # @astro/api-contracts
├── docs/                  # Architecture and development guides
└── .github/workflows/     # CI
```

## Current Status

| Component | Status |
|-----------|--------|
| Mini App | Runnable Next.js app with local demo data |
| Creator Panel | Runnable Next.js dashboard; pilot-ready frontend polish (PANEL-FE-08) |
| Backend | Health endpoints only — no DB, auth, or business logic |
| API Contracts | TypeScript placeholders — not wired into apps yet |

## Local Development

Prerequisites: Node 20, pnpm 9.1.2, Python 3.11+

```bash
pnpm install
pnpm dev:miniapp          # http://localhost:3000
pnpm dev:creator-panel    # http://localhost:3001
pnpm dev:backend          # http://localhost:8000
```

See [docs/LOCAL_DEV.md](docs/LOCAL_DEV.md) for details.

## Checks

```bash
pnpm check                # lint + typecheck + build (turbo)
pnpm --filter @astro/miniapp lint
pnpm --filter @astro/creator-panel lint
pnpm --filter @astro/api-contracts typecheck
cd backend && pip install -e ".[dev]" && python -m pytest
```

## Intentionally Not Implemented

- Real backend business logic, auth, payments, Telegram webhook validation
- Database migrations and persistence
- Production deployment claims

See [docs/NEXT_STEPS.md](docs/NEXT_STEPS.md) for the recommended development sequence.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [API Boundaries](docs/API_BOUNDARIES.md)
- [Local Development](docs/LOCAL_DEV.md)
- [Creator Panel Frontend IA](docs/CREATOR_PANEL_FRONTEND_IA.md)
- [App Builder UX Guide](docs/APP_BUILDER_UX_GUIDE.md)
- [Creator Panel Frontend Roadmap](docs/PANEL_FRONTEND_ROADMAP.md)
- [Pilot Creator Panel QA](docs/PILOT_CREATOR_PANEL_QA.md)
- [Migration Report](docs/MIGRATION_REPORT.md)
- [Agent Rules](AGENTS.md)
