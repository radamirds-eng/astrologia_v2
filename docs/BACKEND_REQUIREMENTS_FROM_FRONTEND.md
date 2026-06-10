# Backend Requirements From Finished Frontend

**Package:** BACKEND-FE-CONTRACTS-01  
**Status:** Contract documentation only — no backend implementation, no frontend wiring in this package.  
**Base:** `main` after Mini App API adapter + presentation cleanup merge.

---

## 1. Executive Summary

The Astro Platform frontend is intentionally demo/local/mock today. The Mini App ships design presets, tenant runtime config resolution from URL/localStorage, and an optional API generation adapter. The Creator Panel ships navigation, tenant settings UI, preview via `tenantPreview`, and dashboard pages backed by mock snapshots and browser storage.

This document defines the **exact backend contracts** required to replace demo behavior with real platform services. It is derived from the finished frontend on `main` and aligned with shared types in `packages/api-contracts`.

**Priority labels:**

| Label | Meaning |
|-------|---------|
| **P0** | Needed for first real integration (tenant config, auth shell, public runtime, analytics ingest) |
| **P1** | Needed for paid pilot (orders, finance, payouts, analytics dashboards) |
| **P2** | Later (platform settings, audit log, advanced integrations) |

**Out of scope for this package:** backend persistence, payment providers, frontend adapter wiring, UI changes.

---

## 2. Current Frontend Surfaces

### 2.1 Creator Panel routes (primary navigation)

| Route | Page | Permission (frontend today) | Data source |
|-------|------|----------------------------|-------------|
| `/` | Overview dashboard | `view_overview` | Mock panel data + local tenant draft |
| `/settings` | Tenant settings | `manage_settings` | `localStorage` draft (`TenantRuntimeConfig`) |
| `/preview` | Mini App preview center | `manage_settings` | Local draft → `tenantPreview` query param |
| `/analytics` | Analytics dashboard | `view_analytics` | `getAnalyticsMockSnapshot()` |
| `/finance` | Finance dashboard | `view_finance` | `getFinanceMockSnapshot()` |
| `/orders` | Orders & reports | `view_finance` *(temporary)* | `getOrdersMockSnapshot()` |
| `/platform-settings` | Platform settings shell | `manage_settings` | Static `ComingSoonPanel` placeholders |

**Secondary routes** (exist but not in primary task nav): `/audience`, `/readings`, `/integration`, `/login`, `/logout`. These use repository adapters (`dataSource.ts`) with demo/API stubs and provisional `/v1/creator/*` paths documented in `apps/creator-panel/docs/BACKEND_CONTRACT_NOTES.md`.

### 2.2 Mini App runtime flow

```mermaid
flowchart TB
  creatorSettings["Creator /settings localStorage draft"]
  creatorPreview["Creator /preview tenantPreview param"]
  publishedConfig["Backend published runtime config"]
  miniappRuntime["Mini App runtime"]
  designPreset["Bundled design preset by activeDesignId"]
  generateAPI["POST /api/generate"]
  creatorSettings --> creatorPreview
  creatorPreview -->|"base64url JSON"| miniappRuntime
  publishedConfig --> miniappRuntime
  miniappRuntime --> designPreset
  miniappRuntime --> generateAPI
```

**Mini App config resolution** (`apps/miniapp/src/features/miniapp/runtime.ts`):

1. SSR → `DEFAULT_TENANT_RUNTIME_CONFIG`
2. Client: URL `tenantPreview` param → validate → persist to `astroguide-miniapp.tenant-preview`
3. Else: read stored preview payload
4. Else: default config

**Design presets** are bundled in the frontend (`apps/miniapp/src/features/miniapp/designs/`). Backend stores only `design.activeDesignId` (and optional unused `activeCopyPresetId` / `activeLayoutPresetId` fields).

**Generation modes** (`NEXT_PUBLIC_DATA_SOURCE`):

- `demo` (default): local mock generation
- `api`: `GET /api/miniapp/readiness` + `POST /api/generate`

### 2.3 Shared contract shape

Primary tenant config type: `TenantRuntimeConfig` in `packages/api-contracts/src/tenantRuntime.ts` — brand, design, products, support, payments, copyOverrides, tenantId, updatedAt.

---

## 3. Current Demo / Mock / Local Behavior

| Surface | Current source | Key / mechanism | Backend replacement |
|---------|---------------|-----------------|---------------------|
| Tenant draft | Browser | `astroguide-creator.tenant-config-draft` → `TenantRuntimeConfig` | `GET/PUT /api/creator/tenant/draft` |
| Mini App preview | URL + browser | `tenantPreview` query param; `astroguide-miniapp.tenant-preview` | Published config via `GET /api/public/tenants/{tenantSlug}/runtime` |
| Mini App live config | Hardcoded default | `DEFAULT_TENANT_RUNTIME_CONFIG` when no preview | Same public runtime endpoint |
| Overview metrics | Mock | `mockPanelData.ts`, `OverviewDemoFunnel` | Overview/summary API (P1) |
| Analytics | Mock | `getAnalyticsMockSnapshot()` — bypasses `analyticsRepository` | Analytics events + summary APIs |
| Finance | Mock | `getFinanceMockSnapshot()` — bypasses `financeRepository` | Finance summary/transactions/payouts APIs |
| Orders | Mock | `getOrdersMockSnapshot()` — no repository yet | Orders/reports APIs |
| Platform settings | Placeholders | `ComingSoonPanel` for account, notifications, integrations, Telegram, payments, audit | Platform settings + audit APIs (P2) |
| Creator auth | Demo | `demoAuthRepository` grants all 7 frontend permissions | `GET /api/creator/session`, permissions API |
| Mini App generation | Demo or API | `demo`: local mock; `api`: readiness + generate only | Extend with tenant-scoped generation + order linkage (P1) |
| Mini App user state | Browser | reports, balance, transactions in `astroguide-miniapp.*` | Backend orders/payments (P1) |

**Important gaps:**

- Analytics/finance/orders pages call mock snapshots directly, not `dataSource.ts` repositories.
- Creator Panel adapter paths use `/v1/creator/*`; this document standardizes on `/api/creator/*` (see open questions).
- No backend fetch for live tenant config in Mini App yet.

---

## 4. Required Backend Modules

| Module | Responsibility | Priority |
|--------|---------------|----------|
| **Tenants** | Tenant identity, slug, status, ownership | P0 |
| **Tenant drafts** | Mutable creator-edited config before publish | P0 |
| **Published runtime** | Immutable published snapshot for Mini App | P0 |
| **Creator users** | Authenticated creator accounts | P0 |
| **Roles / permissions** | Route-level access control | P0 |
| **Analytics ingestion** | Event collection from Mini App and panel | P0 |
| **Analytics queries** | Summary, timeseries, product breakdown | P1 |
| **Payments** | Payment initiation, status, provider webhooks | P1 |
| **Refunds** | Refund records linked to payments | P1 |
| **Platform fees** | Commission calculation and ledger | P1 |
| **Creator balances** | Available/pending balance per tenant | P1 |
| **Payout requests** | Creator-initiated withdrawal requests | P1 |
| **Payout ledger** | Immutable financial movement log | P1 |
| **Orders** | Paid/unpaid order lifecycle | P1 |
| **Reports / generation runs** | Link orders to `POST /api/generate` results | P1 |
| **Delivery status** | Report delivery to end user | P1 |
| **Client contact metadata** | Name/contact captured at order time | P1 |
| **Audit log** | Platform settings and admin actions | P2 |
| **Platform settings** | Account, notifications, integrations config | P2 |

---

## 5. Required Entities

### Tenant

- **Purpose:** Root platform entity; owns slug, status, and links to draft/published config.
- **Important fields:** `tenantId`, `slug`, `status` (`draft` | `published` | `suspended`), `ownerCreatorId`, `createdAt`, `updatedAt`
- **Frontend surface:** `/settings`, public runtime, all tenant-scoped APIs
- **Priority:** P0

### TenantDraftConfig

- **Purpose:** Mutable config edited in Creator Panel `/settings`; mirrors `TenantRuntimeConfig`.
- **Important fields:** `tenantId`, `config` (`TenantRuntimeConfig` body), `revision`, `updatedAt`, `updatedByCreatorId`
- **Frontend surface:** `/settings` (replaces `localStorage`), `/preview` (draft preview)
- **Priority:** P0

### TenantPublishedConfig

- **Purpose:** Immutable snapshot after publish; served to live Mini App.
- **Important fields:** `tenantId`, `publishedConfig` (`TenantRuntimeConfig`), `publishedAt`, `publishedByCreatorId`, `revision`, `checksum`
- **Frontend surface:** Live Mini App, published preview mode
- **Priority:** P0

### CreatorUser

- **Purpose:** Authenticated user of Creator Panel.
- **Important fields:** `creatorId`, `tenantId`, `displayName`, `email`, `telegramUserId`, `roleId`, `status`, `lastLoginAt`
- **Frontend surface:** Auth shell, session display, `/platform-settings` account section
- **Priority:** P0

### CreatorRole

- **Purpose:** Named role with permission set (owner, manager, analyst, support).
- **Important fields:** `roleId`, `tenantId`, `name`, `permissionKeys[]`
- **Frontend surface:** Route guards, `/integration` debug display
- **Priority:** P0

### CreatorPermission

- **Purpose:** Atomic capability key checked by backend and frontend.
- **Important fields:** Permission key string (see section 7)
- **Frontend surface:** All guarded routes
- **Priority:** P0

### AnalyticsEvent

- **Purpose:** Funnel and product analytics event record.
- **Important fields:** `eventId`, `tenantId`, `eventName`, `anonymousSessionId`, `productType`, `payload`, `source`, `occurredAt`, `ingestedAt`
- **Frontend surface:** `/analytics`, Mini App funnel
- **Priority:** P0 (ingest), P1 (query dashboards)

### Payment

- **Purpose:** End-user payment for a product/order.
- **Important fields:** `paymentId`, `tenantId`, `orderId`, `amountCents`, `currency`, `status`, `provider`, `providerPaymentId`, `platformFeeCents`, `creatorShareCents`, `createdAt`, `completedAt`
- **Frontend surface:** `/finance`, Mini App checkout placeholder
- **Priority:** P1

### Refund

- **Purpose:** Refund against a payment.
- **Important fields:** `refundId`, `paymentId`, `amountCents`, `reason`, `status`, `createdAt`
- **Frontend surface:** `/finance` transactions
- **Priority:** P1

### PlatformFee

- **Purpose:** Platform commission applied to a payment.
- **Important fields:** `feeId`, `paymentId`, `feePercent`, `feeAmountCents`, `currency`
- **Frontend surface:** `/finance` commission section (`FinanceCommission` mock shape)
- **Priority:** P1

### CreatorBalance

- **Purpose:** Current creator share balance for a tenant.
- **Important fields:** `tenantId`, `availableCents`, `pendingCents`, `currency`, `lastUpdatedAt`
- **Frontend surface:** `/finance` summary cards and balance breakdown
- **Priority:** P1

### PayoutRequest

- **Purpose:** Creator request to withdraw available balance.
- **Important fields:** `payoutId`, `tenantId`, `amountCents`, `currency`, `status` (`requested` | `processing` | `paid` | `rejected`), `requestedAt`, `processedAt`, `note`
- **Frontend surface:** `/finance` payout history and request action
- **Priority:** P1

### PayoutLedgerEntry

- **Purpose:** Immutable ledger line for balance movements.
- **Important fields:** `entryId`, `tenantId`, `type` (`payment_credit` | `platform_fee` | `payout_debit` | `refund_debit`), `amountCents`, `referenceId`, `createdAt`
- **Frontend surface:** `/finance` transactions (backend source of truth)
- **Priority:** P1

### Order

- **Purpose:** Commercial order linking client, product, payment, and generation.
- **Important fields:** `orderId`, `tenantId`, `clientName`, `productType`, `amountCents`, `currency`, `paymentStatus`, `generationStatus`, `deliveryStatus`, `source`, `createdAt`, `updatedAt`
- **Frontend surface:** `/orders`, overview order snippets
- **Priority:** P1

### ReportGenerationRun

- **Purpose:** Backend generation execution linked to an order; wraps existing `GenerationRecord`.
- **Important fields:** `runId`, `orderId`, `generationId`, `productType`, `status`, `startedAt`, `completedAt`, `errorCode`
- **Frontend surface:** `/orders` detail, Mini App result flow
- **Priority:** P1

### ReportDelivery

- **Purpose:** Delivery of generated report to end user.
- **Important fields:** `deliveryId`, `orderId`, `runId`, `status` (`pending` | `delivered` | `failed`), `deliveredAt`, `channel` (`miniapp` | `telegram` | `email`)
- **Frontend surface:** `/orders` delivery status column
- **Priority:** P1

### ClientContact

- **Purpose:** Client metadata captured at order/checkout time.
- **Important fields:** `contactId`, `orderId`, `displayName`, `telegramUserId`, `email`, `birthDataStatus`, `questionnaireStatus`
- **Frontend surface:** `/orders` detail panel
- **Priority:** P1

### AuditLogEntry

- **Purpose:** Record of sensitive platform/creator actions.
- **Important fields:** `entryId`, `tenantId`, `actorCreatorId`, `action`, `resourceType`, `resourceId`, `metadata`, `occurredAt`
- **Frontend surface:** `/platform-settings` audit section (placeholder)
- **Priority:** P2

---

## 6. Required API Endpoints

All paths use the platform namespace convention `/api/creator/*`, `/api/public/*`, `/api/analytics/*`. Existing backend routes are listed for reference.

### 6.1 Existing backend (shipped)

| Method | Path | Priority | Notes |
|--------|------|----------|-------|
| `GET` | `/health` | — | Liveness |
| `GET` | `/api/platform/status` | — | Platform status |
| `GET` | `/api/miniapp/readiness` | P0 | Mini App API mode check |
| `POST` | `/api/astro/calculate` | P1 | Astro engine |
| `POST` | `/api/generate` | P0 | Generation (extend with tenant/order scope P1) |
| `GET` | `/api/generations` | P2 | Debug/ops list |
| `GET` | `/api/generations/{generationId}` | P1 | Report retrieval |

### 6.2 Tenant config

**Status: implemented (BE-TENANT-01).** See [TENANT_BACKEND_API.md](./TENANT_BACKEND_API.md). Creator routes use the default tenant without auth until BE-AUTH-01.

| Method | Path | Priority | Purpose |
|--------|------|----------|---------|
| `GET` | `/api/creator/tenant` | P0 | Tenant metadata (id, slug, status, published revision) |
| `GET` | `/api/creator/tenant/draft` | P0 | Load draft `TenantRuntimeConfig` |
| `PUT` | `/api/creator/tenant/draft` | P0 | Save draft config |
| `POST` | `/api/creator/tenant/publish` | P0 | Validate draft → create published snapshot |
| `GET` | `/api/public/tenants/{tenantSlug}/runtime` | P0 | Public published config for live Mini App |

**Future alias:** `GET /api/miniapp/config?tenant={slug}` may proxy public runtime for Mini App adapter convenience (P0 in FE-MINIAPP-RUNTIME-01).

### 6.3 Creator auth / session

| Method | Path | Priority | Purpose |
|--------|------|----------|---------|
| `GET` | `/api/creator/session` | P0 | Current session DTO (creatorId, role, permissions, expiry) |
| `GET` | `/api/creator/permissions` | P0 | Permission keys for current user |

**Future (P1):** `POST /api/creator/login`, `POST /api/creator/logout`

### 6.4 Analytics

| Method | Path | Priority | Purpose |
|--------|------|----------|---------|
| `POST` | `/api/analytics/events` | P0 | Ingest single or batch analytics events |
| `GET` | `/api/creator/analytics/summary` | P1 | KPI summary for period |
| `GET` | `/api/creator/analytics/timeseries` | P1 | Time-bucketed metrics |
| `GET` | `/api/creator/analytics/products` | P1 | Per-product funnel/revenue rows |

Query params: `period` (`today`, `7d`, `30d`, `90d`), optional `from`/`to`.

### 6.5 Finance

| Method | Path | Priority | Purpose |
|--------|------|----------|---------|
| `GET` | `/api/creator/finance/summary` | P1 | Balance, revenue, commission summary |
| `GET` | `/api/creator/finance/transactions` | P1 | Ledger-style transaction list |
| `GET` | `/api/creator/finance/payouts` | P1 | Payout history |
| `POST` | `/api/creator/finance/payouts` | P1 | Request new payout (`manage_payouts`) |

### 6.6 Orders / reports

| Method | Path | Priority | Purpose |
|--------|------|----------|---------|
| `GET` | `/api/creator/orders` | P1 | Paginated order list with filters |
| `GET` | `/api/creator/orders/{orderId}` | P1 | Order detail + client contact + generation/delivery |
| `GET` | `/api/creator/reports` | P1 | Report/generation run list |
| `GET` | `/api/creator/reports/{reportId}` | P1 | Full report/generation record |

### 6.7 Platform settings

| Method | Path | Priority | Purpose |
|--------|------|----------|---------|
| `GET` | `/api/creator/platform-settings` | P2 | Account, notification, integration preferences |
| `PUT` | `/api/creator/platform-settings` | P2 | Update platform settings |

### 6.8 Audit

| Method | Path | Priority | Purpose |
|--------|------|----------|---------|
| `GET` | `/api/creator/audit-log` | P2 | Paginated audit entries (`view_audit_log`) |

### 6.9 Path divergence note

Creator Panel API adapters today expect `/v1/creator/*` paths (see `apps/creator-panel/docs/BACKEND_CONTRACT_NOTES.md`). New backend implementation should use `/api/creator/*` per platform namespace rules; FE-CREATOR-BE-01 will align adapter paths.

---

## 7. Required Permissions

### 7.1 Target backend permission keys

| Permission | Purpose | Route / action |
|------------|---------|----------------|
| `view_dashboard` | Overview dashboard | `/` |
| `edit_settings` | Edit tenant draft config | `/settings` |
| `publish_tenant` | Publish draft to live runtime | Publish action on `/settings` or `/preview` |
| `view_analytics` | Analytics dashboard | `/analytics` |
| `view_finance` | Finance dashboard | `/finance` |
| `view_orders` | Orders & reports dashboard | `/orders` |
| `manage_payouts` | Request and view payouts | Payout request on `/finance` |
| `manage_platform_settings` | Platform settings shell | `/platform-settings` |
| `view_audit_log` | Audit log section | `/platform-settings` audit (future) |

**Do not reuse `view_finance` for `/orders`.** Orders require dedicated `view_orders`.

### 7.2 Frontend permission mapping (temporary — do not change in this package)

| Backend target | Frontend today | Notes |
|----------------|----------------|-------|
| `view_dashboard` | `view_overview` | Map in FE-CREATOR-BE-01 adapter |
| `edit_settings` | `manage_settings` | Same route guard |
| `publish_tenant` | *(not enforced)* | Add when publish API ships |
| `view_analytics` | `view_analytics` | Match |
| `view_finance` | `view_finance` | Match |
| `view_orders` | **`view_finance`** | Temporary reuse; TODO in `orders/page.tsx` |
| `manage_payouts` | *(not defined)* | Finance page shows mock payout UI only |
| `manage_platform_settings` | `manage_settings` | Platform settings reuses settings permission |
| `view_audit_log` | *(not defined)* | Placeholder only |

**Frontend permission list today** (`apps/creator-panel/src/features/auth/permissions.ts`): `view_overview`, `view_analytics`, `view_audience`, `view_readings`, `view_finance`, `manage_settings`, `manage_integration`. Demo auth grants all seven.

Shared contract type: `CreatorPermission` in `packages/api-contracts/src/creatorBackend.ts`.

---

## 8. Required Analytics Events

| Event name | Source | Required payload | tenant_id | product_type | anonymous session id | timestamp | Priority |
|------------|--------|------------------|-----------|--------------|---------------------|-----------|----------|
| `app_open` | miniapp | `{ entryPoint?, designId? }` | required | optional | required | required | P0 |
| `product_view` | miniapp | `{ productType, screen? }` | required | required | required | required | P0 |
| `form_start` | miniapp | `{ productType, step? }` | required | required | required | required | P0 |
| `form_submit` | miniapp | `{ productType, fieldCount? }` | required | required | required | required | P0 |
| `report_generated` | miniapp, backend | `{ productType, generationId, status }` | required | required | required | required | P0 |
| `payment_started` | miniapp | `{ productType, orderId?, amountCents? }` | required | required | required | required | P1 |
| `payment_completed` | miniapp, backend | `{ productType, orderId, paymentId, amountCents, currency }` | required | required | required | required | P1 |

**Ingest endpoint:** `POST /api/analytics/events`

**Suggested request body:**

```json
{
  "events": [
    {
      "eventName": "product_view",
      "tenantId": "demo-tenant",
      "anonymousSessionId": "anon-uuid",
      "productType": "main_product",
      "occurredAt": "2026-06-10T12:00:00Z",
      "source": "miniapp",
      "payload": { "screen": "catalog" }
    }
  ]
}
```

**Frontend mock alignment:** Analytics mock uses `eventType`, `action`, `product` fields in `AnalyticsEventRow` — map to normalized event names on ingest.

---

## 9. Required Finance / Payout Flows

### 9.1 Summary flow

1. End user completes payment → `Payment` created with `platformFeeCents` and `creatorShareCents`.
2. `CreatorBalance.availableCents` increases by creator share; `PlatformFee` recorded.
3. Creator Panel `/finance` reads summary via `GET /api/creator/finance/summary` (replaces `FinanceMockSnapshot.summaryCards`, `balanceBreakdown`, `commission`).

### 9.2 Transaction ledger

- All money movements append `PayoutLedgerEntry` rows.
- `GET /api/creator/finance/transactions` returns paginated ledger view (replaces `FinanceTransactionRow[]` mock).
- Transaction types align with mock: `payment`, `refund`, `payout`, `fee`, `adjustment`.

### 9.3 Payout request flow

1. Creator with `manage_payouts` submits `POST /api/creator/finance/payouts` with `amountCents`.
2. Backend validates against `CreatorBalance.availableCents`.
3. Creates `PayoutRequest` in `requested` status; reserves balance as `pendingCents`.
4. Ops/provider processes payout → status `paid` or `rejected`; ledger entry written.
5. `GET /api/creator/finance/payouts` returns history (replaces `FinancePayoutHistoryItem[]`).

### 9.4 Platform fee model

- Mock uses `platformFeePercent`, `grossRevenue`, `platformCommission`, `creatorShare` (`FinanceCommission`).
- Backend must calculate fees at payment time; frontend displays backend-computed values only.

---

## 10. Required Order / Report Flows

### 10.1 Order lifecycle

Mock order statuses (`OrdersMockSnapshot`):

- **Payment:** `pending`, `paid`, `failed`, `refunded`
- **Generation:** `not_started`, `in_progress`, `completed`, `failed`
- **Delivery:** `pending`, `delivered`, `failed`

Backend `Order` entity tracks all three dimensions independently.

### 10.2 Order creation flow (P1)

1. Mini App checkout (future) or manual order → `Order` created.
2. Payment webhook updates `paymentStatus`.
3. On paid → trigger `ReportGenerationRun` via extended `POST /api/generate` (tenant + order context).
4. Generation completion updates `generationStatus`; `report_generated` analytics event emitted.
5. Delivery channel updates `deliveryStatus` and creates `ReportDelivery`.

### 10.3 Creator Panel orders UI

- `GET /api/creator/orders` — list with filters (product, payment, generation status) matching mock filter options.
- `GET /api/creator/orders/{orderId}` — detail including `ClientContact`, generation run id, report URL (when available), internal notes (creator-only).

### 10.4 Reports API

- `GET /api/creator/reports` — list generation runs / delivered reports.
- `GET /api/creator/reports/{reportId}` — wraps existing `GenerationRecord` plus order/delivery linkage.

---

## 11. Required Tenant Publish Flow

```mermaid
sequenceDiagram
  participant Creator as CreatorPanel
  participant API as Backend
  participant Public as PublicRuntime
  participant MiniApp as MiniApp

  Creator->>API: PUT /api/creator/tenant/draft
  API-->>Creator: draft saved revision N
  Creator->>API: POST /api/creator/tenant/publish
  API->>API: validate TenantRuntimeConfig
  API->>API: create TenantPublishedConfig revision N
  API-->>Creator: publishedAt revision N
  MiniApp->>Public: GET /api/public/tenants/{slug}/runtime
  Public-->>MiniApp: TenantPublishedConfig
```

**Validation rules (minimum):**

- At least one enabled product
- Valid `design.activeDesignId` (must exist in frontend design catalog)
- Required brand fields non-empty
- `paymentsEnabled=true` requires `providerStatus=active`

**Draft preview (unchanged in this package):** Creator Panel continues passing draft via `tenantPreview` for local preview. Live Mini App uses published config only.

**Permission:** `publish_tenant` required for `POST /api/creator/tenant/publish`.

---

## 12. Required Public Runtime Config for Mini App

**Endpoint:** `GET /api/public/tenants/{tenantSlug}/runtime`

**Response shape:** Published subset of `TenantRuntimeConfig`:

```typescript
{
  tenantId: string;
  slug: string;
  publishedAt: string;
  revision: number;
  config: TenantRuntimeConfig; // brand, design, products, support, payments, copyOverrides
}
```

**Mini App adapter gap:** No runtime fetch exists today. FE-MINIAPP-RUNTIME-01 will add adapter to load published config (replacing default-only live mode while keeping `tenantPreview` for draft preview).

**Design presets:** Remain frontend-bundled. Backend stores and validates `activeDesignId` only.

**Generation flags:** Public runtime may include `generationMode: "demo" | "api"` per tenant when backend controls rollout (optional P1).

---

## 13. Migration Plan (Local / Mock → Backend)

### Phase A — P0 foundation

| Step | Action |
|------|--------|
| A1 | Implement tenant draft GET/PUT + publish + public runtime |
| A2 | Implement creator session + permissions API |
| A3 | Wire Creator Panel settings to draft API (FE-CREATOR-BE-01); keep localStorage as offline fallback optional |
| A4 | Wire Mini App live mode to public runtime (FE-MINIAPP-RUNTIME-01) |
| A5 | Keep `NEXT_PUBLIC_DATA_SOURCE=demo` as default |

### Phase B — Analytics P0/P1

| Step | Action |
|------|--------|
| B1 | Implement `POST /api/analytics/events` |
| B2 | Emit events from Mini App funnel (replace `astro-reading.funnel-events` local-only storage) |
| B3 | Implement analytics summary/timeseries/products GET APIs |
| B4 | Switch `/analytics` from mock snapshot to API repository |

### Phase C — Orders & finance P1

| Step | Action |
|------|--------|
| C1 | Implement orders/reports APIs |
| C2 | Implement finance summary/transactions/payouts |
| C3 | Add `view_orders` to backend; update frontend adapter (not UI) to use it |
| C4 | Link `POST /api/generate` to order context |
| C5 | Switch `/finance` and `/orders` from mock to API |

### Phase D — Platform P2

| Step | Action |
|------|--------|
| D1 | Platform settings GET/PUT |
| D2 | Audit log API |
| D3 | Payment provider webhooks in `/api/webhooks/*` |

### Environment variables

| Variable | App | Role |
|----------|-----|------|
| `NEXT_PUBLIC_DATA_SOURCE` | Both | `demo` (default) or `api` |
| `NEXT_PUBLIC_AUTH_MODE` | Creator Panel | `demo` or `backend` |
| `NEXT_PUBLIC_API_BASE_URL` | Both | Backend base URL when in API/backend mode |

---

## 14. Suggested Implementation Packages

| # | Package | Scope |
|---|---------|-------|
| 1 | **BE-TENANT-01** | Tenant draft persistence + publish + public runtime config |
| 2 | **BE-AUTH-01** | Creator session + roles/permissions |
| 3 | **FE-CREATOR-BE-01** | Creator Panel backend adapter (`/api/creator/*`, permission mapping) |
| 4 | **FE-MINIAPP-RUNTIME-01** | Mini App public runtime config adapter |
| 5 | **BE-ANALYTICS-01** | Analytics event ingestion + summary API |
| 6 | **BE-ORDERS-01** | Orders/reports backend |
| 7 | **BE-FINANCE-01** | Payments/finance/payout ledger |
| 8 | **PILOT-SMOKE-01** | End-to-end pilot smoke test |

See [NEXT_STEPS.md](./NEXT_STEPS.md) for monorepo sequencing.

---

## 15. Open Questions / Assumptions

1. **API path prefix:** Frontend adapters use `/v1/creator/*`; platform convention is `/api/creator/*`. FE-CREATOR-BE-01 must reconcile (prefer `/api/creator/*` for new backend).
2. **Auth mechanism:** Cookie session vs bearer token; Telegram creator login vs email — unresolved in frontend.
3. **Multi-tenancy:** Assumed one primary tenant per creator account for pilot; multi-tenant creators deferred.
4. **Payment provider:** Not chosen; webhooks will live under `/api/webhooks/*`.
5. **Overview/audience/readings routes:** May stay on mock/demo longer than primary nav; P1 endpoints optional.
6. **Design preset versioning:** Assumed frontend-bundled presets; backend validates ID only. CDN-hosted presets are P2.
7. **`activeCopyPresetId` / `activeLayoutPresetId`:** Present in contract but unused by Mini App runtime today.
8. **Publish vs preview:** Draft preview via `tenantPreview` remains a frontend concern; backend does not need to encode preview payloads.
9. **Generation tenant scope:** Current `POST /api/generate` is not tenant-scoped; BE-ORDERS-01 should add tenant/order linkage.
10. **PDF delivery:** Frontend-only PDF today; backend PDF rendering out of scope for pilot.

---

## Related Documents

- [NEXT_STEPS.md](./NEXT_STEPS.md) — recommended package sequence
- [MINIAPP_BACKEND_INTEGRATION.md](./MINIAPP_BACKEND_INTEGRATION.md) — current Mini App API adapter
- [BACKEND_GENERATION_PIPELINE.md](./BACKEND_GENERATION_PIPELINE.md) — generation lifecycle
- `apps/creator-panel/docs/BACKEND_CONTRACT_NOTES.md` — provisional frontend adapter paths
- `packages/api-contracts/src/tenantRuntime.ts` — tenant config contract
- `packages/api-contracts/src/creatorBackend.ts` — backend permission and analytics event types
