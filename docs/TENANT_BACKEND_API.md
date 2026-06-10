# Tenant Backend API

**Package:** BE-TENANT-01  
**Status:** Backend endpoints implemented; Creator Panel tenant adapter wired in FE-CREATOR-BE-01.

This document describes tenant draft persistence, publish flow, and public runtime config for the Astro Platform backend MVP.

## Overview

The backend stores tenant configuration in a JSON file with atomic writes. Creator endpoints operate on a single default tenant until BE-AUTH-01 adds session-scoped multi-tenant access.

| Concern | MVP behavior |
|---------|----------------|
| Auth | None — creator routes target `DEFAULT_TENANT_ID` |
| Storage | `backend/data/tenants.json` |
| Draft | Mutable config edited via creator API |
| Published | Immutable snapshot served to live Mini App |
| Public runtime | Published config only — draft never exposed |

## Environment

| Variable | Default | Purpose |
|----------|---------|--------|
| `DEFAULT_TENANT_ID` | `demo-tenant` | Default tenant record id |
| `DEFAULT_TENANT_SLUG` | `demo-astrologer` | Public runtime slug |
| `TENANTS_STORAGE` | `backend/data/tenants.json` | JSON persistence path |

## Endpoints

### Creator tenant metadata

`GET /api/creator/tenant`

Returns tenant account metadata for the default tenant.

```json
{
  "tenant": {
    "id": "demo-tenant",
    "slug": "demo-astrologer",
    "status": "active",
    "createdAt": "2026-06-11T12:00:00.000Z",
    "updatedAt": "2026-06-11T12:00:00.000Z",
    "publishedAt": null
  }
}
```

### Creator tenant draft

`GET /api/creator/tenant/draft`

Auto-seeds the default tenant with draft config from `backend/data/tenant_default_draft.json` (mirrors `DEFAULT_TENANT_RUNTIME_CONFIG` in `packages/api-contracts`).

`PUT /api/creator/tenant/draft`

Accepts full `TenantRuntimeConfig` and persists it as draft.

```json
{
  "config": {
    "tenantId": "demo-tenant",
    "brand": { "...": "..." },
    "design": { "activeDesignId": "wireframe", "allowPreviewOverride": true },
    "products": [ "..." ],
    "support": { "...": "..." },
    "payments": { "...": "..." },
    "copyOverrides": { "...": "..." },
    "updatedAt": "2026-06-11T12:00:00.000Z"
  }
}
```

Response:

```json
{
  "tenantId": "demo-tenant",
  "slug": "demo-astrologer",
  "status": "draft",
  "config": { "...": "..." },
  "updatedAt": "2026-06-11T12:00:00.000Z"
}
```

### Publish

`POST /api/creator/tenant/publish`

Validates draft config and copies it into published config.

```json
{
  "tenantId": "demo-tenant",
  "slug": "demo-astrologer",
  "status": "published",
  "config": { "...": "..." },
  "publishedAt": "2026-06-11T12:05:00.000Z"
}
```

### Public runtime

`GET /api/public/tenants/{tenantSlug}/runtime`

Returns published runtime config by slug. Returns `404 TENANT_PUBLISHED_CONFIG_NOT_FOUND` if the tenant was never published.

```json
{
  "tenantId": "demo-tenant",
  "slug": "demo-astrologer",
  "config": { "...": "..." },
  "publishedAt": "2026-06-11T12:05:00.000Z"
}
```

## Publish flow

```mermaid
sequenceDiagram
  participant Creator as CreatorPanel_future
  participant API as Backend
  participant Public as PublicRuntime
  participant MiniApp as MiniApp_future

  Creator->>API: PUT /api/creator/tenant/draft
  API-->>Creator: draft saved
  Creator->>API: POST /api/creator/tenant/publish
  API->>API: validate slug design products
  API-->>Creator: publishedAt
  MiniApp->>Public: GET /api/public/tenants/demo-astrologer/runtime
  Public-->>MiniApp: published TenantRuntimeConfig
```

## Validation rules

Publish validates:

1. Tenant slug is non-empty and URL-safe (`^[a-z0-9-]+$`)
2. Draft config exists
3. `design.activeDesignId` is one of: `wireframe`, `cosmic_editorial`, `dark_feminine_luxury`, `soft_pink_feminine`, `lunar_alchemy`, `sky_clarity_modern`
4. At least one product has `enabled: true`
5. Each `productType` matches known backend product types
6. `brand.brandName` and `brand.appName` are non-empty
7. If `payments.paymentsEnabled` is true, `payments.providerStatus` must be `active`

## Error codes

| Code | HTTP | When |
|------|------|------|
| `TENANT_NOT_FOUND` | 404 | Tenant id/slug missing from storage |
| `TENANT_DRAFT_NOT_FOUND` | 404 | No draft config available |
| `TENANT_PUBLISHED_CONFIG_NOT_FOUND` | 404 | Public runtime before publish |
| `TENANT_VALIDATION_FAILED` | 400 | General publish validation failure |
| `TENANT_STORAGE_FAILED` | 500 | JSON read/write failure |
| `TENANT_INVALID_SLUG` | 400 | Invalid tenant slug |
| `TENANT_UNSUPPORTED_DESIGN` | 400 | Unknown design preset id |
| `TENANT_NO_ENABLED_PRODUCTS` | 400 | No enabled products at publish |

## JSON naming

Tenant namespace responses use **camelCase** to match `packages/api-contracts/src/tenantBackend.ts` and nested `TenantRuntimeConfig`. Generation endpoints remain snake_case until a later contract unification pass.

## Shared contracts

TypeScript types live in `packages/api-contracts/src/tenantBackend.ts`:

- `CreatorTenantResponse`
- `TenantDraftResponse`
- `UpdateTenantDraftRequest`
- `PublishTenantResponse`
- `PublicTenantRuntimeResponse`

Nested config uses `TenantRuntimeConfig` from `tenantRuntime.ts`.

## Known limitations

- No auth — all creator routes use the default tenant
- JSON file storage only (no Postgres)
- Creator Panel supports `NEXT_PUBLIC_CREATOR_DATA_SOURCE=demo|api` for tenant settings/publish (FE-CREATOR-BE-01)
- Mini App API runtime requires published config; unpublished tenant returns controlled unavailable state in API mode
- Design presets are validated by id only (presets remain frontend-bundled)
- Single-tenant MVP until BE-AUTH-01

## Mini App adapter (FE-MINIAPP-RUNTIME-01)

Mini App loads published runtime via `GET /api/public/tenants/{tenantSlug}/runtime` when `NEXT_PUBLIC_RUNTIME_SOURCE=api`. Preview via `tenantPreview` still takes priority over API runtime.

Env:

```bash
NEXT_PUBLIC_RUNTIME_SOURCE=api
NEXT_PUBLIC_TENANT_SLUG=demo-astrologer
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

### Local smoke

```bash
cd backend && python3 -m pytest
python3 -m uvicorn app.main:app --reload --port 8000

curl http://localhost:8000/api/creator/tenant/draft
curl -X POST http://localhost:8000/api/creator/tenant/publish
curl http://localhost:8000/api/public/tenants/demo-astrologer/runtime
```

Then run Mini App with the env above. See [MINIAPP_BACKEND_INTEGRATION.md](./MINIAPP_BACKEND_INTEGRATION.md) for full combinations with generation source.

## Creator Panel adapter (FE-CREATOR-BE-01)

Creator Panel `/settings` and `/preview` use tenant backend endpoints when `NEXT_PUBLIC_CREATOR_DATA_SOURCE=api`. Analytics, finance, and other dashboard pages still use `NEXT_PUBLIC_DATA_SOURCE` separately.

| Mode | Env | Load | Save | Publish |
|------|-----|------|------|---------|
| demo | unset / `demo` | localStorage | localStorage | disabled (informational) |
| api | `api` | `GET /api/creator/tenant/draft` | `PUT /api/creator/tenant/draft` | `POST /api/creator/tenant/publish` |

Env:

```bash
NEXT_PUBLIC_CREATOR_DATA_SOURCE=api
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

Implementation:

- `apps/creator-panel/src/features/api/tenantApi.ts` — tenant backend client
- `apps/creator-panel/src/features/tenant/tenantDraftService.ts` — demo vs API orchestration

Preview behavior:

- Settings preview uses in-memory config (unsaved edits OK) via `tenantPreview`
- Preview center in API mode loads backend draft on mount

### Local smoke (Creator Panel)

```bash
# Terminal 1
cd backend && uvicorn app.main:app --reload --port 8000

# Terminal 2 — apps/creator-panel/.env.local
NEXT_PUBLIC_CREATOR_DATA_SOURCE=api
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
pnpm dev:creator-panel
```

Flow: `/settings` loads draft → save → publish → `/preview` opens Mini App with `tenantPreview`.

## Next packages

1. **PILOT-SMOKE-01** — End-to-end tenant publish + Mini App runtime smoke test

See [NEXT_STEPS.md](./NEXT_STEPS.md).
