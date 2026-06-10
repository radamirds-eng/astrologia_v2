# Backend Generation Pipeline

BE-03 hardens the generation API contract and MVP persistence layer on top of the BE-02 real local Astro Engine. BE-04 keeps that flow synchronous while making the Mini App integration surface safer and clearer.

## Runtime Choice

- FastAPI in `backend/` is the backend runtime for Astro Platform.
- The earlier Node/Express draft is treated as a business contract reference only.
- This package does not replace the backend stack.

## Pipeline

```text
USER_FORM
  -> BACKEND_VALIDATION
  -> ASTRO_ENGINE
  -> ASTRO_DATA
  -> PROMPT_BY_PRODUCT_TYPE
  -> PROMPT_VARIABLE_INJECTION
  -> AI_GENERATION
  -> BACKEND_RESPONSE
  -> FRONTEND_PDF
  -> USER_DOWNLOAD
```

## Responsibilities

- Backend validates request fields and product requirements.
- Backend selects prompt and example files by `product_type`.
- Backend injects `user_data`, `astro_data`, `personal_request`, `questionnaire_answers`, and `example_text`.
- Backend returns frontend-friendly generation output plus `pdf_template_key`.
- Backend exposes a public readiness check and explicit CORS configuration for local frontend API mode.
- Frontend is responsible for PDF generation and file download.

## Generation Response Shape

`POST /api/generate` now returns:

- `generation_id`
- `status`
- `product_type`
- `user_data`
- `astro_data.structured` as the full astro calculation response
- `astro_data.formatted` as prompt/PDF-ready formatted blocks
- `generated_text`
- `pdf_template_key`

The API no longer returns the raw astro calculation object directly at `astro_data`; it is now wrapped into `structured` and `formatted`.

## Generation Lifecycle

Generation records now move through explicit statuses:

- `created`
- `validating`
- `calculating_astro`
- `astro_calculated`
- `building_prompt`
- `prompt_built`
- `generating_text`
- `completed`
- `failed`

The API remains synchronous for now, but the persisted record keeps the lifecycle for future async execution and debugging.

## Engine Modes

- `ASTRO_ENGINE_MODE=dev` uses a deterministic development engine for local development and schema-safe tests.
- `ASTRO_ENGINE_MODE=real` uses local Swiss Ephemeris calculations through `pyswisseph` in Moshier mode.
- `AI_PROVIDER=mock` is the default and returns deterministic development text.
- `AI_PROVIDER=openai` can be enabled later with `OPENAI_API_KEY`.
- JSON storage at `backend/data/generations.json` is MVP-only and not production persistence.

## Real Astro Engine MVP

Real mode currently performs:

- local city resolution from a bundled dictionary
- timezone-aware local-to-UTC conversion using `zoneinfo`
- Julian Day calculation
- 10 required planet positions
- 12 Placidus houses
- planet-to-house assignment
- basic aspects with a 6-degree orb
- additional points: Ascendant, Midheaven, North Node, South Node, Lilith, and Part of Fortune

Prompt generation uses only the formatted astro blocks from the backend response. AI still does not calculate astrology.

## Persistence Behavior

Generation persistence now:

- creates a record as early as possible
- updates status before each major stage
- stores `completed_at` for successful runs
- stores `failed_at` and an `{ error_code, message, stage }` object for failed runs
- writes JSON storage atomically through a temporary file + replace
- returns `GENERATION_STORAGE_FAILED` for invalid or unwritable JSON storage

## Local City Dictionary

Bundled city coverage in BE-02:

- Москва / Moscow
- Санкт-Петербург / Saint Petersburg
- Киев / Kyiv
- Минск / Minsk
- Алматы / Almaty
- Ереван / Yerevan
- Тбилиси / Tbilisi
- Баку / Baku
- Стамбул / Istanbul
- Рим / Rome
- Милан / Milan
- Турин / Turin
- Париж / Paris
- Лондон / London
- Нью-Йорк / New York
- Лос-Анджелес / Los Angeles
- Дубай / Dubai

## Supported Product Types

- `free`
- `low_ticket_personal_growth`
- `low_ticket_money`
- `low_ticket_relationships`
- `main_product`

## Current Endpoints

- `POST /api/astro/calculate`
- `POST /api/generate`
- `GET /api/generations`
- `GET /api/generations/{generation_id}`
- `GET /api/miniapp/readiness`
- `GET /health`
- `GET /api/platform/status`

`GET /api/generations` returns a lightweight list for operational/debugging use. It intentionally omits `final_prompt`.

`GET /api/generations/{generation_id}` still returns the full record, including `final_prompt`, for backend/dev workflows. In production, that field must not be exposed to unauthenticated users.

## Mini App Integration Readiness

- The backend remains synchronous in BE-04; no async job orchestration is introduced yet.
- `NEXT_PUBLIC_DATA_SOURCE=demo|api` remains a frontend concern, but the backend now documents the API mode contract.
- `GET /api/miniapp/readiness` can be used before switching the Mini App to API mode.
- The backend continues to support `AI_PROVIDER=mock` for deterministic demo/dev integration.

## CORS

- `CORS_ALLOWED_ORIGINS` is parsed as a comma-separated list.
- Default local development origins are `http://localhost:3000` and `http://localhost:3001`.
- Production deployments should set explicit trusted frontend origins and should not use wildcard CORS by default.

## Explicit Non-Goals

- No external geocoding API
- No payments
- No Telegram runtime
- No backend PDF generation
- No production readiness claim

## Known Limitations

- Real mode depends on bundled local calculations only; it does not call external city or astrology APIs.
- Chiron is not returned in current real mode because `pyswisseph` Moshier mode requires additional Swiss Ephemeris files for that point. The backend does not fake Chiron values.
- JSON storage remains MVP-only and is not a substitute for database-backed concurrency or audit storage.
- Frontend PDF generation remains outside the backend.
