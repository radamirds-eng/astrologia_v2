# Orders & Reports Backend API

**Status:** Implemented in ORDERS-REPORTS-01 — JSON-backed orders created from successful generation.

## Endpoints

| Method | Path | Purpose |
|--------|------|---------|
| `GET` | `/api/creator/orders?period=30d&limit=50` | Paginated order list |
| `GET` | `/api/creator/orders/{orderId}` | Order detail |
| `GET` | `/api/creator/reports?period=30d&limit=50` | Report list (derived from orders) |
| `GET` | `/api/creator/reports/{reportId}` | Report detail by generation id |

Query params for orders list:

- `period`: `today`, `7d`, `30d` (default), `90d`
- `status`: `new`, `in_progress`, `completed`, `failed`
- `productType`: product id (`free`, `main_product`, …)
- `limit`: 1–200 (default 50)

## Order creation from generation

After a successful `POST /api/generate`, the backend creates an order record automatically:

- Links `report.generationId` to the generation id
- Sets `client.name` from the generate request
- Sets `paymentStatus`:
  - `free` for `product_type=free`
  - `pending_payment` for paid products (placeholder)
- Sets `generationStatus=completed`, `deliveryStatus=ready`, `status=completed`

Failed generations do **not** create orders.

## Storage

Orders append to `backend/data/orders.json` (configurable via `ORDERS_STORAGE`).

- Atomic writes with thread lock
- No Postgres in this MVP

## Payment placeholders

Paid product orders are stored with `paymentStatus=pending_payment`. No payment provider, webhooks, or finance ledger is implemented yet.

Next package: **PAYMENTS-FINANCE-FOUNDATION-01**.

## Creator Panel env

```bash
NEXT_PUBLIC_DATA_SOURCE=demo   # mock orders (default)
NEXT_PUBLIC_DATA_SOURCE=api    # fetch /api/creator/orders
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

The `/orders` page remains gated by `view_orders`.

## Local smoke

```bash
# Start backend first
curl -X POST http://localhost:8000/api/generate \
  -H "Content-Type: application/json" \
  -d @docs/examples/generate-low-ticket-request.json

curl "http://localhost:8000/api/creator/orders?limit=5"
curl "http://localhost:8000/api/creator/orders/{orderId}"
curl "http://localhost:8000/api/creator/reports?limit=5"
```

Or run the extended smoke script:

```bash
bash scripts/pilot-e2e-smoke.sh http://localhost:8000
```

## Limitations

- Single default tenant aggregation
- Orders only from successful generation (no standalone checkout)
- Payment statuses are placeholders
- Delivery/source fields are MVP defaults (`miniapp`, `ready`)
- No real auth on creator routes yet
