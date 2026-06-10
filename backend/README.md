# Astro Platform Backend

Python FastAPI backend foundation for the Astro Platform monorepo.

## Status

This backend now includes the BE-01 product generation foundation. It still avoids production claims and uses development-only seams for astrology calculation, AI generation, and persistence.

## Endpoints

- `GET /health` — simple liveness check
- `GET /api/platform/status` — platform readiness placeholder
- `POST /api/astro/calculate` — contract-shaped dev/mock astro calculation
- `POST /api/generate` — validated generation flow with product registry, prompt engine, and AI provider abstraction
- `GET /api/generations/{id}` — saved generation record retrieval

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

## Environment

Relevant backend env vars:

- `AI_PROVIDER=mock|openai`
- `OPENAI_API_KEY=...`
- `PROMPTS_DIR=backend/prompts`
- `EXAMPLES_DIR=backend/examples`
- `GENERATIONS_STORAGE=backend/data/generations.json`
- `ASTRO_ENGINE_MODE=dev`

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

## Current Limitations

- Dev/mock astro engine only
- Mock AI provider by default
- JSON file storage only
- Frontend PDF generation only; no backend PDF rendering
