# Creator Panel Frontend Information Architecture

This document describes the Creator Panel navigation structure after **PANEL-FE-04**.

## Route map

| Route | Nav label | Type | Description |
|-------|-----------|------|-------------|
| `/` | Обзор | Real (local) + demo metrics | Pilot control center: readiness score, setup progress with deep links, next-step actions, design/products/texts summaries, preview shortcuts, demo funnel |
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
- `/` — reads draft on client for readiness score, setup progress, summaries, and preview shortcuts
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

## Overview dashboard (`/`)

After **PANEL-FE-04**, the Overview page is a pilot-ready control center with nine blocks:

| Block | Purpose |
|-------|---------|
| Готовность приложения | Readiness score from `buildSetupValidation` (9 scorable items; `payments` and `backend` excluded from %) |
| Прогресс настройки | Full validation checklist with status badges and deep links to builder anchors |
| Что сделать дальше | Priority action cards (high/medium/demo) generated from draft state |
| Активный дизайн | Current design name, id, description; wireframe warning |
| Продукты | Enabled count, main_product status, product list, global validation warnings |
| Тексты | Override presence, groups with custom text, empty-default explanation |
| Быстрые ссылки превью | Screen shortcuts via `tenantPreview` + link to `/preview` |
| Демо-метрики / воронка | Static mock data with explicit demo disclaimer |
| Backend later notice | Pilot disclaimer: local draft, mock analytics/finance/orders |

### Readiness score logic

- Source: `buildSetupValidation(config)` in `setupValidation.ts`
- Scorable: all items except `backend_later` (9 items)
- Done: `status === "done"`
- Display: `N из 9 пунктов готово` + progress bar
- `Backend позже` shown separately (non-blocking)

### Deep links from Overview

| Validation id | Builder anchor |
|---------------|----------------|
| `brand` | `/settings#brand` |
| `design` | `/settings#design` |
| `products`, `main_product`, `product_cta`, `product_prices` | `/settings#products` |
| `texts_reviewed` | `/settings#copy` |
| `support`, `legal` | `/settings#support` |
| `payments` | `/settings#payments` |
| `backend` | no route (docs-only future work) |

Overview updates on page load/navigation after `/settings` save (no live sync).
