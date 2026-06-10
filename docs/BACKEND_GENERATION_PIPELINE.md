# Backend Generation Pipeline

BE-01 establishes the first product generation foundation inside the existing FastAPI backend.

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

## BE-01 Temporary Implementations

- `ASTRO_ENGINE_MODE=dev` uses a deterministic mock astro engine with the future response shape.
- `AI_PROVIDER=mock` is the default and returns deterministic development text.
- `AI_PROVIDER=openai` can be enabled later with `OPENAI_API_KEY`.
- JSON storage at `backend/data/generations.json` is MVP-only and not production persistence.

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

- No real Swiss Ephemeris or production astrology engine in BE-01
- No payments
- No Telegram runtime
- No backend PDF generation
- No production readiness claim
