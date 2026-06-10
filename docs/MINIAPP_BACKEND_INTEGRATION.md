# Mini App Backend Integration

This document defines the BE-04 integration contract between the Mini App frontend and the backend generation API. It prepares API mode without changing Mini App UI in this package.

## Data Source Modes

- `demo` — frontend uses local/demo adapters and does not depend on backend availability
- `api` — frontend calls the backend and uses real backend responses

## Expected Frontend Env

```bash
NEXT_PUBLIC_DATA_SOURCE=demo|api
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## Current Backend Routes

- `POST /api/generate`
- `GET /api/generations/{generation_id}`
- `POST /api/astro/calculate`
- `GET /api/miniapp/readiness`

## Future Backend Namespaces

These are documented for direction only. They are not implemented in BE-04:

- `/api/miniapp/*`
- `/api/creator/*`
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
