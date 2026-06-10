# Creator Panel Frontend Information Architecture

This document describes the Creator Panel navigation structure after **PANEL-FE-08**.

## Route map

| Route | Nav label | Type | Description |
|-------|-----------|------|-------------|
| `/` | Обзор | Real (local) + demo metrics | Pilot control center: readiness score, setup progress with deep links, next-step actions, design/products/texts summaries, preview shortcuts, demo funnel |
| `/settings` | Конструктор | Real (local) | Mini App builder: brand, design, texts, products, support, payments, advanced JSON |
| `/preview` | Превью | Real (local preview) | Preview Center: design demo cards, screen links, copyable `tenantPreview` URLs |
| `/analytics` | Аналитика | Mock placeholder | Demo KPIs, 6-step funnel, product performance, traffic, event stream, insights, export placeholder |
| `/finance` | Финансы | Mock placeholder | Demo revenue, balance breakdown, commission, payout status, transactions, product revenue, export placeholder |
| `/orders` | Заказы | Mock placeholder | Demo orders dashboard: KPIs, pipeline, filters, expandable order details, export placeholder |
| `/platform-settings` | Настройки | Mock placeholder | Account, notifications, integrations, Telegram, payments, backend status placeholders |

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

Mock data lives in `apps/creator-panel/src/features/tenant/mockPanelData.ts`, `mockAnalyticsData.ts`, `mockFinanceData.ts`, and `mockOrdersData.ts`.

Shared badge constants: `apps/creator-panel/src/config/demoPageLabels.ts`.

Mock pages also show an amber `DemoBackendBanner` callout below the header.

## Permission matrix

| Route | `requiredPermission` | Notes |
|-------|---------------------|-------|
| `/` | `view_overview` | |
| `/analytics` | `view_analytics` | |
| `/finance` | `view_finance` | |
| `/orders` | `view_finance` | Temporary — future backend contract should add `view_orders` |
| `/settings` | `manage_settings` | |
| `/preview` | `manage_settings` | |
| `/platform-settings` | `manage_settings` | |

Demo session (`NEXT_PUBLIC_AUTH_MODE=demo`) grants all permissions locally.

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

## Analytics dashboard (`/analytics`)

After **PANEL-FE-05**, the Analytics page is a polished mock dashboard with ten sections:

| Block | Purpose |
|-------|---------|
| Период | Russian tabs: Сегодня / 7 дней / 30 дней / 90 дней via `?period=` |
| KPI cards | 9 demo metrics (visits, funnel steps, revenue, conversion, avg check) |
| Воронка конверсии | 6 steps with bar visualization and conversion rates |
| Эффективность продуктов | 5 canonical products with views, form starts, generations, payments, revenue |
| Источники трафика | Telegram, Instagram, TikTok, direct, referral |
| Последние действия | Mock event stream with safe demo user names |
| Выводы | Demo insight bullets |
| Экспорт CSV | Placeholder button (no real export) |
| Backend requirements | Future Mini App events list |

### Date range behavior

- Uses existing `parseDateRange(searchParams?.period)` and shell `DateRangeSelector`
- Page-level Russian tabs update `?period=` without backend calls
- Mock values scale by period via `getAnalyticsMockSnapshot(period)` in `mockAnalyticsData.ts`

### Future backend events (UI note only)

`app_open`, `product_view`, `form_start`, `form_submit`, `report_generated`, `payment_started`, `payment_completed`

No event tracking or API integration in this package.

## Finance dashboard (`/finance`)

After **PANEL-FE-06**, the Finance page is a polished mock dashboard with eleven sections:

| Block | Purpose |
|-------|---------|
| Период | Russian tabs via `?period=` |
| Сводка выручки | 8 KPI cards (revenue, orders, avg check, commission, balance, pending, paid out, refunds) |
| Баланс креатора | Line-item balance breakdown (demo) |
| Комиссия платформы | 15% fee mock calculation |
| Статус выплат | Current + future payout states (read-only) |
| Транзакции | Payments, commissions, refunds, payouts with order id |
| Выручка по продуктам | 5 canonical products |
| История выплат | Payout ledger placeholder |
| Финансовый отчёт | Export placeholder button |
| Backend requirements | Future finance storage requirements |

### Date range behavior

- Uses `parseDateRange(searchParams?.period)` and page-level Russian tabs
- Mock values scale by period via `getFinanceMockSnapshot(period)` in `mockFinanceData.ts`

### Export placeholder

«Скачать финансовый отчёт» shows: *Финансовый отчёт будет доступен после подключения backend.*

### Future backend finance (UI note only)

payments, orders, refunds, platform fees, creator balance, payout requests, payout ledger

## Orders dashboard (`/orders`)

After **PANEL-FE-07**, the Orders page is a polished mock operations dashboard with eleven sections:

| Block | Purpose |
|-------|---------|
| Период | Russian tabs via `?period=` |
| Сводка заказов | 8 KPI cards (total, paid, pending payment, generating, ready, errors, demo revenue, avg check) |
| Воронка заказов | 8 pipeline stages from creation to cancellation |
| Фильтры | Local product / payment / generation filters (client-side only) |
| Заказы и отчёты | Table (desktop) + cards (mobile) with expandable order detail |
| Детали заказа | Birth data / questionnaire labels, statuses, report URL placeholder, internal notes |
| Экспорт заказов | Export placeholder button |
| Backend requirements | Future orders, payments, generation, delivery, metadata, audit log |

### Date range behavior

- Uses `parseDateRange(searchParams?.period)` and page-level Russian tabs
- Summary and pipeline counts scale by period via `getOrdersMockSnapshot(period)` in `mockOrdersData.ts`
- Individual order rows keep fixed demo dates (filters operate client-side)

### Export placeholder

«Экспорт заказов» shows: *Экспорт заказов будет доступен после подключения backend.*

### Future backend orders (UI note only)

orders, payments, generation runs, delivery status, client metadata, audit log

## Platform settings (`/platform-settings`)

After **PANEL-FE-08**, the Platform Settings page is a structured placeholder with six sections:

| Section | Purpose |
|---------|---------|
| Статус подключения | Backend and local draft status badges |
| Аккаунт | Profile, email, security — future auth backend |
| Уведомления | Email/Telegram alerts — future backend |
| Интеграции | Webhook and API keys — future backend |
| Telegram | Bot, Mini App, webhook — future backend |
| Платежи | Payment provider and payout status — future backend |
| Backend | Auth, persistence, orders/finance API readiness |

All sections show «Будет подключено позже». No forms or save logic.

## Pilot polish (`PANEL-FE-08`)

After **PANEL-FE-08**, the panel is pilot-ready with:

- Russian-first shell copy (TopBar, date range, auth badges, access states)
- Consistent demo badges and amber banners on mock pages
- Mobile brand visible in sidebar; nav scroll hint on narrow screens
- Platform settings expanded from dead placeholder to structured sections
- Pilot QA checklist: [`PILOT_CREATOR_PANEL_QA.md`](PILOT_CREATOR_PANEL_QA.md)
