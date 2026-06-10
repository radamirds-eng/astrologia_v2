# Pilot Creator Panel QA

Checklist for showing the Creator Panel to pilot astrologers before backend integration.

## Before the demo

1. Start Creator Panel locally: `pnpm dev:creator-panel` (http://localhost:3001)
2. Open `/settings` (Конструктор) and configure brand, design, products, texts
3. Click **Сохранить локально** — preview and overview read from browser localStorage only
4. Open `/preview` and verify Mini App links open with `tenantPreview`
5. Open `/` (Обзор) and confirm readiness score and setup progress reflect the saved draft

## What is real vs demo

| Area | Status | Notes |
|------|--------|-------|
| `/settings` — builder | **Local only** | Saves to browser localStorage; not synced across devices |
| `/preview` | **Local preview** | Encodes draft into `tenantPreview` URL param |
| `/` — overview readiness | **Real (local)** | Derived from saved draft validation |
| `/` — demo metrics/funnel | **Mock** | Static numbers; period selector does not call API |
| `/analytics` | **Mock** | All KPIs, funnel, events are frontend demo data |
| `/finance` | **Mock** | Revenue, balance, transactions, payouts are demo |
| `/orders` | **Mock** | Orders, filters, details are demo; no real clients |
| `/platform-settings` | **Placeholder** | All sections show «Будет подключено позже» |
| Auth | **Demo session** | `NEXT_PUBLIC_AUTH_MODE=demo` grants full permissions locally |

## What not to promise

- Real payments, payouts, or creator balance
- Real order tracking or report generation status
- Saving settings to cloud or publishing to production Mini App
- Analytics event collection or CSV/PDF export (buttons are placeholders)
- Account settings, Telegram bot setup, or payment provider connection
- Multi-user roles or permission management beyond demo session

## Manual QA checklist

Open each route and verify:

- [ ] `/` — loads; readiness score; demo banner visible; nav «Обзор» active
- [ ] `/settings` — save locally works; sticky action bar visible on mobile; validation panel shows
- [ ] `/preview` — design cards; screen links copy/open; empty state if no local save
- [ ] `/analytics?period=7d` — period tabs work; KPI cards; funnel; export placeholder message
- [ ] `/finance?period=7d` — period tabs; transactions table scrolls on mobile
- [ ] `/orders?period=7d` — filters reduce list; expand order detail; empty state when no matches
- [ ] `/platform-settings` — 6 placeholder sections; connection status badges
- [ ] Nav — all 7 labels in Russian; active state correct; horizontal scroll on narrow screen
- [ ] TopBar — Russian labels (Период, Выйти, Демо-данные)
- [ ] No unexpected API calls in Network tab during navigation

## Demo label standard

Mock pages show three header badges:

- **Frontend demo**
- **Backend не подключён**
- **Данные демонстрационные**

Plus an amber banner explaining that data is demo-only.

Builder pages (`/settings`, `/preview`) use:

- **Локальный черновик** / **Frontend demo**
- **Backend не подключён**
- **Preview доступно** (settings only)

## Permissions note

| Route | Permission used |
|-------|-----------------|
| `/` | `view_overview` |
| `/analytics` | `view_analytics` |
| `/finance` | `view_finance` |
| `/orders` | `view_finance` (temporary — future backend should add `view_orders`) |
| `/settings`, `/preview`, `/platform-settings` | `manage_settings` |

Demo session grants all permissions. No real auth or role management is implemented.

## Known limitations

- Settings exist only in browser localStorage for the current browser profile
- Mock dashboard period scaling affects summary counts, not individual row dates
- TopBar period selector and page-level period tabs both exist (by design)
- Legacy routes (`/audience`, `/readings`, `/integration`) are hidden from nav and may show English copy
- Platform settings have no forms or save actions
- Export buttons show placeholder messages only; no CSV/PDF generation

## What backend will connect later

- Tenant config persistence and publish flow
- Auth session and role-based permissions (including `view_orders`)
- Analytics event ingestion and storage
- Finance: payments, balance, commission, payout ledger
- Orders: order lifecycle, generation runs, delivery status
- Platform settings: account, notifications, Telegram, payment provider
- Real CSV/PDF export for analytics, finance, and orders

## Recommended next package

**BACKEND-FE-CONTRACTS-01 — Backend Requirements From Finished Frontend**
