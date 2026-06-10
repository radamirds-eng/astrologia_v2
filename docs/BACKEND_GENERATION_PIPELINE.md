# Backend Generation Pipeline

BE-02 extends the FastAPI backend with a real local Astro Engine MVP while preserving the BE-01 product generation foundation.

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
- Backend returns structured generation output plus `pdf_template_key`.
- Frontend is responsible for PDF generation and file download.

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
- `GET /api/generations/{id}`
- `GET /health`
- `GET /api/platform/status`

## Explicit Non-Goals

- No external geocoding API
- No payments
- No Telegram runtime
- No backend PDF generation
- No production readiness claim

## Known Limitations

- Real mode depends on bundled local calculations only; it does not call external city or astrology APIs.
- Chiron is not returned in current real mode because `pyswisseph` Moshier mode requires additional Swiss Ephemeris files for that point. The backend does not fake Chiron values.
- JSON storage remains MVP-only.
- Frontend PDF generation remains outside the backend.
