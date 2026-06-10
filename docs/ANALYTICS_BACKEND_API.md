# Analytics Backend API

**Status:** Implemented in ANALYTICS-01 — JSON-backed event ingestion and creator analytics aggregation.

## Endpoints

| Method | Path | Purpose |
|--------|------|---------|
| `POST` | `/api/analytics/events` | Ingest Mini App (or other) analytics events |
| `GET` | `/api/creator/analytics/summary?period=7d` | Aggregated KPI counts |
| `GET` | `/api/creator/analytics/timeseries?period=7d` | Daily event counts |
| `GET` | `/api/creator/analytics/products?period=7d` | Metrics grouped by `productType` |

Period query values: `today`, `7d` (default), `30d`, `90d`.

## Event ingestion

```bash
curl -X POST http://localhost:8000/api/analytics/events \
  -H "Content-Type: application/json" \
  -d '{
    "events": [{
      "eventName": "app_open",
      "tenantId": "demo-tenant",
      "anonymousSessionId": "anon_test",
      "occurredAt": "2026-06-11T12:00:00Z",
      "source": "miniapp"
    }]
  }'
```

Response:

```json
{ "accepted": 1 }
```

### Event names

- `app_open`
- `product_view`
- `form_start`
- `form_submit`
- `report_generated`
- `payment_started` (accepted; not emitted by Mini App yet)
- `payment_completed` (accepted; not emitted by Mini App yet)

### Payload shape

| Field | Required | Notes |
|-------|----------|-------|
| `eventName` | yes | One of the names above |
| `tenantId` | yes | Tenant id from runtime config |
| `anonymousSessionId` | yes | Stable browser session id |
| `occurredAt` | yes | ISO-8601 UTC datetime |
| `source` | yes | `miniapp`, `creator-panel`, or `backend` |
| `productType` | no | Product id for product-scoped events |
| `payload` | no | Optional object (e.g. `generationId`) |

## Storage

Events append to `backend/data/analytics_events.json` (configurable via `ANALYTICS_STORAGE`).

- Atomic writes with thread lock (same pattern as generations/tenants)
- No Postgres in this MVP

## Aggregation

- Filters by `DEFAULT_TENANT_ID` and `occurredAt` within the selected period
- **Summary conversion rate:** `reportsGenerated / max(formStarts, 1) * 100`
- **Product conversion rate:** same formula per `productType`

## Frontend env

### Mini App

```bash
NEXT_PUBLIC_ANALYTICS_SOURCE=demo   # default — no backend calls
NEXT_PUBLIC_ANALYTICS_SOURCE=api    # POST events to backend
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

Anonymous session id is stored in `localStorage` as `astroguide-miniapp.analytics-session`.

### Creator Panel

```bash
NEXT_PUBLIC_DATA_SOURCE=demo   # mock snapshot (default)
NEXT_PUBLIC_DATA_SOURCE=api    # fetch /api/creator/analytics/*
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

## Local smoke

```bash
# Start backend first
curl -X POST http://localhost:8000/api/analytics/events \
  -H "Content-Type: application/json" \
  -d '{"events":[{"eventName":"app_open","tenantId":"demo-tenant","anonymousSessionId":"anon_test","occurredAt":"2026-06-11T12:00:00Z","source":"miniapp"}]}'

curl "http://localhost:8000/api/creator/analytics/summary?period=7d"
curl "http://localhost:8000/api/creator/analytics/timeseries?period=7d"
curl "http://localhost:8000/api/creator/analytics/products?period=7d"
```

Or run the extended backend smoke script:

```bash
bash scripts/pilot-e2e-smoke.sh http://localhost:8000
```

## Limitations

- Single default tenant aggregation (no multi-tenant auth filter)
- No traffic source breakdown or live event stream in API mode
- Payment events accepted but not emitted from Mini App
- No Postgres; JSON file is source of truth
- Creator `/analytics` traffic and event stream sections show placeholders in API mode
