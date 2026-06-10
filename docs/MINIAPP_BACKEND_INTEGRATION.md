# Mini App Backend Integration

This document defines the BE-04 integration contract between the Mini App frontend and the backend generation API. It prepares API mode without changing Mini App UI in this package.

## Data Source Modes

- `demo` — frontend uses local/demo adapters and does not depend on backend availability
- `api` — frontend calls the backend and uses real backend responses

## Expected Frontend Env

```bash
NEXT_PUBLIC_DATA_SOURCE=demo|api
NEXT_PUBLIC_RUNTIME_SOURCE=demo|api
NEXT_PUBLIC_TENANT_SLUG=demo-astrologer
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

`NEXT_PUBLIC_DATA_SOURCE` controls report generation. `NEXT_PUBLIC_RUNTIME_SOURCE` controls tenant branding, products, design, and copy.

### Env combinations

| Use case | Runtime | Generation |
|----------|---------|------------|
| Local design/demo | `demo` | `demo` |
| Backend runtime + demo generation | `api` | `demo` |
| Backend runtime + backend generation | `api` | `api` |

## Current Backend Routes

- `POST /api/generate`
- `GET /api/generations/{generation_id}`
- `POST /api/astro/calculate`
- `GET /api/miniapp/readiness`
- `GET /api/public/tenants/{tenantSlug}/runtime`

## Platform Backend Routes (implemented)

Tenant and generation namespaces are live on the platform backend:

- `GET/PUT /api/creator/tenant/draft`, `POST /api/creator/tenant/publish` — Creator Panel tenant settings
- `GET /api/public/tenants/{tenantSlug}/runtime` — Mini App published runtime
- `POST /api/generate`, `GET /api/generations`, `GET /api/generations/{generation_id}` — report generation
- `GET /api/miniapp/readiness` — pre-generation capability check

Future namespaces (not yet implemented):

- `/api/admin/*`
- `/api/webhooks/*`

## Low-Ticket Request Payload

```json
{
  "name": "Анна",
  "birth_date": "1998-07-23",
  "birth_time": "00:00",
  "birth_city": "Москва",
  "gender": "female",
  "product_type": "low_ticket_personal_growth",
  "language": "ru",
  "personal_request": null,
  "questionnaire_answers": []
}
```

See [docs/examples/generate-low-ticket-request.json](/Users/Radamir/Documents/astro-platform/docs/examples/generate-low-ticket-request.json).

## Main Product Request Payload

```json
{
  "name": "Анна",
  "birth_date": "1998-07-23",
  "birth_time": "00:00",
  "birth_city": "Москва",
  "gender": "female",
  "product_type": "main_product",
  "language": "ru",
  "personal_request": "Хочу понять предназначение и деньги",
  "questionnaire_answers": [
    {
      "question": "В какой сфере сейчас главный запрос?",
      "answer": "Карьера и деньги"
    }
  ]
}
```

See [docs/examples/generate-main-product-request.json](/Users/Radamir/Documents/astro-platform/docs/examples/generate-main-product-request.json).

## Response Shape

`POST /api/generate` returns:

- `generation_id`
- `status`
- `product_type`
- `user_data`
- `astro_data.structured`
- `astro_data.formatted`
- `generated_text`
- `pdf_template_key`

Example response: [docs/examples/generate-low-ticket-response.json](/Users/Radamir/Documents/astro-platform/docs/examples/generate-low-ticket-response.json)

## Frontend Usage Rules

- Use `generated_text` for the result screen
- Use `astro_data.formatted` for human-readable astro blocks
- Use `astro_data.structured` only for advanced rendering, debug views, or future PDF sections
- Use `pdf_template_key` to select the frontend PDF template
- Do not generate astrology in frontend code
- Do not call AI from the frontend

## Error Handling

- Show a user-friendly message in the Mini App
- Preserve backend `error_code` for logging and debugging
- Do not expose stack traces to end users
- Use the shared API error contract:

```json
{
  "status": "error",
  "error_code": "INVALID_PRODUCT_TYPE",
  "message": "Invalid product_type"
}
```

Example error response: [docs/examples/api-error-response.json](/Users/Radamir/Documents/astro-platform/docs/examples/api-error-response.json)

## Demo/API Fallback Rules

- If API mode fails, the Mini App may show a controlled error screen
- Do not silently replace a failed API result with fake astrology in production-facing API mode
- Keep demo mode available as an explicit product/development choice, not as a hidden fallback for broken backend calls

## CORS and Local Development

- Backend local development allows `http://localhost:3000` and `http://localhost:3001` by default
- Origins are configured through `CORS_ALLOWED_ORIGINS`
- Production deployments should use explicit trusted origins and should not enable `*` by default

## Readiness Endpoint

`GET /api/miniapp/readiness` returns:

```json
{
  "status": "ready",
  "api_version": "0.1.0",
  "features": {
    "generation": true,
    "real_astro_engine": true,
    "mock_ai": true,
    "openai_ai": true,
    "json_storage": true,
    "payments": false,
    "telegram_runtime": false
  }
}
```

Purpose:

- Frontend can check whether backend API mode is available
- No auth is required
- No AI call is made
- No astro calculation is made
- No secrets are exposed

## Frontend Adapter (FE-MINIAPP-API-01)

Implementation lives in `apps/miniapp/src/features/api/`:

| File | Role |
|------|------|
| `config.ts` | `getDataSource()`, `getApiBaseUrl()` |
| `client.ts` | Shared `fetchJson` wrapper |
| `errors.ts` | Normalized error codes and Russian user messages |
| `readinessApi.ts` | `fetchMiniAppReadiness()` |
| `generationApi.ts` | `generateReadingViaApi()` |

Mapping modules in `apps/miniapp/src/features/reading/`:

| File | Role |
|------|------|
| `draftToGenerateRequest.ts` | `ReportFormDraft` → `GenerateRequest` |
| `generateResponseToReport.ts` | `GenerateResponse` → `MiniAppReport` |
| `reportGeneration.ts` | Demo/API orchestration entrypoint |

### Request Mapping

| Mini App field | Backend field | Notes |
|----------------|---------------|-------|
| `gender` UI labels | `male` / `female` / `not_specified` | `"Мужской"` → `male`, `"Женский"` → `female` |
| `language` UI labels | `ru` / `en` | `"Русский"` → `ru`, `"English"` → `en` |
| `birth_date` | `YYYY-MM-DD` | Converts from UI `DD.MM.YYYY` |
| `birth_time` | `HH:MM` | Empty → temporary MVP fallback `12:00` |
| `product_type` | same ID | 1:1 mapping for all five products |
| `questionnaire_answers` | `{ question, answer }[]` | Main product only; Russian question labels |
| `personal_request` | required for `main_product` | Blocked in API mode when empty |

### Response Mapping

- `generation_id` → report `id`
- `generated_text` → main result text and `keyInsight`
- `astro_data.formatted` → optional astro sections (planets, houses, aspects, additional points)
- `pdf_template_key` → `pdfReady` metadata only (PDF not generated in frontend yet)
- `astro_data.structured` → not rendered in UI (reserved for debug/future PDF)

### Local Testing

**Demo mode (default):**

```bash
pnpm dev:miniapp
# NEXT_PUBLIC_DATA_SOURCE unset or demo — no backend required
```

**API mode:**

```bash
# Terminal 1
pnpm dev:backend

# Terminal 2 — apps/miniapp/.env.local
NEXT_PUBLIC_DATA_SOURCE=api
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000

pnpm dev:miniapp
```

Complete a report flow from `/reports` through `/flow/generation`. Backend readiness is checked before generation.

### QA Polish (MINIAPP-QA-01)

- `getApiBaseUrl()` strips a trailing slash from `NEXT_PUBLIC_API_BASE_URL` to avoid double-slash request URLs.
- When generation fails in API mode, `/flow/generation` shows a Russian error message and a **«Вернуться и проверить данные»** link back to `/flow/confirmation`. No report is saved on failure.
- If the backend returns `completed` with empty `generated_text`, the result screen shows: *«Текст разбора пока недоступен. Попробуйте позже.»* instead of a blank report.

### Presentation Cleanup (MINIAPP-PRESENTATION-01)

- User-facing Russian copy replaces internal/dev wording in catalog, generation, and confirmation screens.
- Result screen avoids duplicate headings for API reports and groups chart data under «Данные вашей карты».
- PDF actions show «PDF будет доступен позже» instead of dead download links.
- Payment CTAs use «Получить разбор» while `paymentsEnabled` is false.
- Generation errors use formal «вы» form and offer retry plus back-to-confirmation actions.

### Known Limitations

- Birth date must be valid `DD.MM.YYYY` or `YYYY-MM-DD` for API mode
- Unknown birth time uses temporary `12:00` fallback (no dedicated UI toggle)
- `main_product` requires non-empty `personal_request` in API mode
- PDF generation is not implemented — UI shows «PDF будет доступен позже»
- Payments are not implemented — balance top-up is demo-only with an honest placeholder
- Demo seed reports in localStorage are unchanged; API mode affects new generations only
- Creator Panel is not integrated in this package

## Public Runtime Adapter (FE-MINIAPP-RUNTIME-01)

Implementation lives in:

| File | Role |
|------|------|
| `apps/miniapp/src/features/miniapp/runtimeSource.ts` | `getRuntimeSource()`, `getTenantSlug()` |
| `apps/miniapp/src/features/api/publicRuntimeApi.ts` | `fetchPublicTenantRuntime()` |
| `apps/miniapp/src/features/miniapp/runtimeProvider.tsx` | Async bootstrap, preview priority, unavailable UX |
| `apps/miniapp/src/features/miniapp/runtime.ts` | Sync getters, preview detection, cache updates |

### Runtime priority

1. `tenantPreview` query param or stored preview payload
2. `GET /api/public/tenants/{tenantSlug}/runtime` when `NEXT_PUBLIC_RUNTIME_SOURCE=api`
3. Local default tenant config

### Local smoke (runtime API mode)

```bash
# Terminal 1 — backend
cd backend
python3 -m pytest
python3 -m uvicorn app.main:app --reload --port 8000

# Publish default tenant
curl http://localhost:8000/api/creator/tenant/draft
curl -X POST http://localhost:8000/api/creator/tenant/publish
curl http://localhost:8000/api/public/tenants/demo-astrologer/runtime

# Terminal 2 — Mini App (.env.local)
NEXT_PUBLIC_RUNTIME_SOURCE=api
NEXT_PUBLIC_TENANT_SLUG=demo-astrologer
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
pnpm dev:miniapp
```

Expected: Mini App loads published runtime config (design/products/copy). Generation still follows `NEXT_PUBLIC_DATA_SOURCE`.
