# PILOT-E2E-01 — Tenant Runtime + Generation Smoke

**Package:** PILOT-E2E-01  
**Status:** Runbook for the first full SaaS integration loop.

This document verifies the chain already built across BE-TENANT-01, FE-MINIAPP-RUNTIME-01, FE-MINIAPP-API-01, and FE-CREATOR-BE-01:

**Creator Panel `/settings` → tenant draft save → tenant publish → Mini App public runtime → Mini App generation → report result**

No new product features are required. Use mock AI and dev astro mode.

## Prerequisites

- Node.js 20, pnpm 9.1.2
- Python 3.11+
- `curl` (optional: `jq` for pretty output in the smoke script)
- Three terminals (backend, Creator Panel, Mini App)

## Environment matrix (local E2E)

### Backend (root `.env` or shell)

```bash
AI_PROVIDER=mock
ASTRO_ENGINE_MODE=dev
DEFAULT_TENANT_ID=demo-tenant
DEFAULT_TENANT_SLUG=demo-astrologer
TENANTS_STORAGE=backend/data/tenants.json
GENERATIONS_STORAGE=backend/data/generations.json
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001
```

### Creator Panel (`apps/creator-panel/.env.local`)

```bash
NEXT_PUBLIC_CREATOR_DATA_SOURCE=api
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

Analytics/finance pages may stay on demo data (`NEXT_PUBLIC_DATA_SOURCE` unset or `demo`).

### Mini App (`apps/miniapp/.env.local`)

```bash
NEXT_PUBLIC_RUNTIME_SOURCE=api
NEXT_PUBLIC_DATA_SOURCE=api
NEXT_PUBLIC_TENANT_SLUG=demo-astrologer
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

| Toggle | Controls |
|--------|----------|
| `NEXT_PUBLIC_CREATOR_DATA_SOURCE` | Creator Panel tenant draft save/publish |
| `NEXT_PUBLIC_RUNTIME_SOURCE` | Mini App branding, products, design, copy |
| `NEXT_PUBLIC_DATA_SOURCE` | Mini App report generation (`POST /api/generate`) |

For the full loop, all three API modes must be enabled as above.

## Automated backend smoke (optional)

With the backend running on port 8000:

```bash
bash scripts/pilot-e2e-smoke.sh http://localhost:8000
```

This script verifies health, tenant draft, publish, public runtime, readiness, and one generation request. It does **not** replace the manual browser steps below.

---

## Manual E2E steps

### 1. Install dependencies

From the monorepo root:

```bash
pnpm install
cd backend && pip install -e ".[dev]" && cd ..
```

### 2. Start backend

Terminal 1:

```bash
cd backend
python3 -m pytest
python3 -m uvicorn app.main:app --reload --port 8000
```

### 3. Check backend health

```bash
curl http://localhost:8000/health
```

Expected: HTTP 200 with a healthy status payload.

### 4. Seed / get tenant draft

```bash
curl http://localhost:8000/api/creator/tenant/draft
```

Expected: JSON with `config`, default tenant id `demo-tenant`, slug `demo-astrologer`. First call auto-seeds from `backend/data/tenant_default_draft.json`.

### 5. Start Creator Panel in API mode

Terminal 2 — create `apps/creator-panel/.env.local` with the Creator Panel env above, then:

```bash
pnpm dev:creator-panel
```

Open http://localhost:3001/settings

Expected:

- Page loads draft from backend (not localStorage-only copy)
- Intro text mentions backend save/publish

### 6. Save draft

In `/settings`:

1. Optionally change brand name or product title (sanity check)
2. Click **Сохранить черновик**
3. Status badge: «Черновик сохранён на backend»

If there are unsaved edits, save before publish (publish is disabled while dirty).

### 7. Publish tenant

Click **Опубликовать**.

Expected:

- Status badge: «Приложение опубликовано»
- «Опубликовано» timestamp populated in the action bar

Or via curl:

```bash
curl -X POST http://localhost:8000/api/creator/tenant/publish
```

Publish validation requires: valid design id, at least one enabled product, non-empty brand/app name. Default seed passes.

### 8. Confirm public runtime endpoint

```bash
curl http://localhost:8000/api/public/tenants/demo-astrologer/runtime
```

Expected: HTTP 200 with `config` matching published snapshot and `publishedAt` set.

If unpublished, this returns `TENANT_PUBLISHED_CONFIG_NOT_FOUND` and Mini App API runtime mode shows «Настройки приложения пока не опубликованы.»

### 9. Start Mini App in API runtime + API generation mode

Terminal 3 — create `apps/miniapp/.env.local` with the Mini App env above, then:

```bash
pnpm dev:miniapp
```

Open http://localhost:3000

**Important:** Publish the tenant **before** starting Mini App in API runtime mode.

### 10. Confirm Mini App loads published runtime

Expected:

- Brief loading state, then home page with published brand/products
- No «Настройки приложения пока не опубликованы.» unavailable screen

Products on `/reports` reflect the published tenant config (not hardcoded demo defaults only).

### 11. Complete one free report generation

Browser flow:

1. Open http://localhost:3000/reports
2. Select the **free** product (or any enabled product from published config)
3. `/reports/free` → **Начать разбор**
4. `/flow/birth-step-1` — enter name, birth date (`ДД.ММ.ГГГГ`), city
5. `/flow/birth-step-2` — confirm gender / language if shown
6. `/flow/confirmation` — confirm and proceed
7. `/flow/generation` — backend generation runs automatically

Backend path: readiness check → `POST /api/generate` with `product_type: "free"` (or selected product).

### 12. Confirm report result opens

Expected:

- Redirect to `/reports/result/{id}`
- Report title, sections, and birth summary visible
- No error state on the result page

### 13. Confirm generation record exists

```bash
curl "http://localhost:8000/api/generations?limit=5"
```

Expected: at least one record with `status: "completed"` (or equivalent completed lifecycle state).

Optional detail:

```bash
curl http://localhost:8000/api/generations/{generation_id}
```

### 14. Troubleshooting

| Symptom | Likely cause | Fix |
|---------|--------------|-----|
| Creator Panel load error | Backend not running or wrong `NEXT_PUBLIC_API_BASE_URL` | Start backend on `:8000`; restart Creator Panel after env change |
| Publish disabled | Unsaved draft changes | Click **Сохранить черновик** first |
| Publish fails validation | No enabled products or empty brand name | Enable at least one product; fill brand/app name |
| Mini App «не опубликованы» | Tenant not published | Publish from Creator Panel or `POST .../publish` |
| CORS error in browser | Origin not allowed | Set `CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:3001` |
| Generation fails | Backend down or readiness failure | Check `/api/miniapp/readiness`; ensure `AI_PROVIDER=mock` |
| Wrong products/branding | Runtime still demo | Set `NEXT_PUBLIC_RUNTIME_SOURCE=api` and republish |
| Generation uses mock content | Expected in pilot | `AI_PROVIDER=mock` returns deterministic mock text |

Restart Next.js dev servers after changing `.env.local` files.

### 15. Known limitations

- No real login provider — creator session returns a fixed demo user until auth provider ships
- All creator routes use the default tenant (`demo-tenant`) without session validation
- JSON file storage only (`tenants.json`, `generations.json`)
- `NEXT_PUBLIC_DATA_SOURCE`, `NEXT_PUBLIC_RUNTIME_SOURCE`, `NEXT_PUBLIC_CREATOR_DATA_SOURCE`, and `NEXT_PUBLIC_AUTH_MODE` are independent toggles
- `POST /api/generate` is not tenant-scoped yet (BE-ORDERS-01 future)
- Manual browser steps required for full UI verification
- Preview via `tenantPreview` still bypasses published runtime (by design)

## Verification commands (CI parity)

```bash
pnpm install
pnpm -w lint
pnpm -w typecheck
pnpm -w build
cd backend && python3 -m pytest
```

## Related docs

- [TENANT_BACKEND_API.md](./TENANT_BACKEND_API.md) — tenant draft/publish/runtime endpoints
- [MINIAPP_BACKEND_INTEGRATION.md](./MINIAPP_BACKEND_INTEGRATION.md) — Mini App generation + runtime adapters
- [LOCAL_DEV.md](./LOCAL_DEV.md) — local service setup

When `ROBOKASSA_ENABLED=true` and `ROBOKASSA_PASSWORD2` is set, `scripts/pilot-e2e-smoke.sh` also runs the checkout flow: `POST /api/checkout/create` → simulated ResultURL → status poll → `POST /api/checkout/{orderId}/generate`. See [CHECKOUT_FLOW.md](./CHECKOUT_FLOW.md).

## Next package

**PILOT-PAID-01** — Paid pilot smoke + Robokassa hardening
