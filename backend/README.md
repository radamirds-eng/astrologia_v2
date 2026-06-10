# Astro Platform Backend

Python FastAPI backend foundation for the Astro Platform monorepo.

## Status

This backend now includes the BE-03 product generation foundation with a real local Astro Engine MVP, explicit generation lifecycle statuses, and hardened JSON persistence. It still avoids production claims and keeps AI generation, astrology calculation, and persistence as clearly separated seams.

## Endpoints

- `GET /health` — simple liveness check
- `GET /api/platform/status` — platform readiness placeholder
- `GET /api/miniapp/readiness` — integration readiness check for Mini App/API mode
- `POST /api/astro/calculate` — contract-shaped astro calculation in `dev` or `real` mode
- `POST /api/generate` — validated generation flow with lifecycle persistence and nested astro data
- `GET /api/generations` — lightweight generation list for debugging/ops use
- `GET /api/generations/{generation_id}` — full generation record retrieval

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

The backend depends on `pyswisseph` for the local real-mode astro engine.

Generation records are stored in JSON with atomic file replacement and stage-aware failure persistence.

## Environment

Relevant backend env vars:

- `API_VERSION=0.1.0`
- `AI_PROVIDER=mock|openai`
- `OPENAI_API_KEY=...`
- `PROMPTS_DIR=backend/prompts`
- `EXAMPLES_DIR=backend/examples`
- `GENERATIONS_STORAGE=backend/data/generations.json`
- `ASTRO_ENGINE_MODE=dev|real`
- `CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001`

## CORS Behavior

The backend enables FastAPI CORS middleware and parses `CORS_ALLOWED_ORIGINS` as a comma-separated list.

- Default local development origins: `http://localhost:3000`, `http://localhost:3001`
- Local Mini App and Creator Panel can call backend routes in API mode without `*`
- Production should set explicit trusted frontend origins and should not rely on wildcard CORS

## Mini App Integration Surface

Current frontend-facing backend routes:

- `POST /api/generate`
- `GET /api/generations/{generation_id}`
- `POST /api/astro/calculate`
- `GET /api/miniapp/readiness`

See [docs/MINIAPP_BACKEND_INTEGRATION.md](../docs/MINIAPP_BACKEND_INTEGRATION.md) for request/response examples, frontend env guidance, and API mode usage rules.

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
- `/api/public/*` — public tenant runtime config (no auth)

Planned endpoints and entity contracts are documented in [docs/BACKEND_REQUIREMENTS_FROM_FRONTEND.md](../docs/BACKEND_REQUIREMENTS_FROM_FRONTEND.md). No creator, analytics, finance, or orders endpoints are implemented yet.

## Current Limitations

- Mock AI provider by default
- JSON file storage only
- Frontend PDF generation only; no backend PDF rendering
- Real mode uses a bundled city dictionary only; no external geocoding API
- Chiron is omitted in current real mode because Moshier mode does not provide it without extra Swiss Ephemeris files
- `final_prompt` is still visible in detail responses for backend/dev use and must be restricted before public production exposure
