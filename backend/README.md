# Astro Platform Backend

Python FastAPI scaffold for the Astro Platform monorepo.

## Status

This is a foundation-only backend. It exposes health endpoints and defines module/API namespaces for future work. No database, auth, payments, or business logic are implemented yet.

## Endpoints

- `GET /health` — simple liveness check
- `GET /api/platform/status` — platform readiness placeholder

## Local Development

From the monorepo root:

```bash
pnpm dev:backend
```

Or from this directory:

```bash
pip install -e ".[dev]"
python -m uvicorn app.main:app --reload --port 8000
```

## Tests

```bash
cd backend
pip install -e ".[dev]"
python -m pytest
```

## Future API Namespaces

- `/api/miniapp/*` — end-user mini app
- `/api/creator/*` — creator panel
- `/api/admin/*` — internal admin tools
- `/api/webhooks/*` — Telegram and payment webhooks
