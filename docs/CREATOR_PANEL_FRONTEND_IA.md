# Creator Panel Frontend Information Architecture

This document describes the Creator Panel navigation structure after **PANEL-FE-01**.

## Route map

| Route | Nav label | Type | Description |
|-------|-----------|------|-------------|
| `/` | Обзор | Real (local) + demo metrics | Dashboard entry: app status from local draft, setup checklist, quick actions, demo metric cards |
| `/settings` | Конструктор | Real (local) | Mini App builder: brand, design, texts, products, support, payments, advanced JSON |
| `/preview` | Превью | Real (local preview) | Preview Center: design demo cards, screen links, copyable `tenantPreview` URLs |
| `/analytics` | Аналитика | Mock placeholder | Demo funnel, product performance, traffic sources |
| `/finance` | Финансы | Mock placeholder | Demo revenue, balance, transactions, payout status |
| `/orders` | Заказы | Mock placeholder | Demo orders table with payment and generation status |
| `/platform-settings` | Настройки | Mock placeholder | Account, language, notifications, integrations placeholders |

### Legacy routes (hidden from nav)

These routes still exist but are not in the primary navigation:

- `/overview` — redirects to `/`
- `/audience` — legacy CRM demo
- `/readings` — legacy reading mode metrics
- `/integration` — backend integration checklist

## Real local functionality

The following use **local draft storage** (`astroguide-creator.tenant-config-draft` in browser localStorage):

- `/settings` — full `TenantSettingsForm` with explicit "Save locally"
- `/` — reads draft on client for status summary and checklist
- `/preview` — reads draft for preview URL generation

No backend persistence is involved. Saving locally affects only the Creator Panel browser storage.

## Preview flow

1. Creator edits config in `/settings` and optionally saves locally.
2. Preview URLs are built with `encodeTenantPreviewConfig` from `@astro/api-contracts`.
3. URL format: `{MINI_APP_URL}{path}?tenantPreview={base64url-json}`
4. Mini App reads the query param on load and applies tenant config for the session.
5. `/preview` provides per-screen links and per-design preview without changing the saved draft.

Preview encoding semantics and product/design IDs are unchanged from CONFIG/DESIGN packages.

## Mock / demo pages

Pages marked as mock show explicit labels:

- **Frontend demo**
- **Backend не подключён**
- **Данные демонстрационные**

Mock data lives in `apps/creator-panel/src/features/tenant/mockPanelData.ts`.

## Backend not connected

The following are intentionally **not** connected to backend:

- Tenant config save/publish
- Analytics events and storage
- Finance balances, payments, payouts
- Orders and generation status
- Account settings and integrations
- Auth (demo session in `NEXT_PUBLIC_AUTH_MODE=demo`)

## Shell components

- `CreatorPanelShell` — sidebar, top bar, permission gating
- `CreatorPanelNav` — primary navigation with Russian labels
- `CreatorPanelHeader` — page title, description, status badges
- `ComingSoonPanel` — shared placeholder block

`DashboardShell` remains as a backward-compatible alias for legacy pages.
