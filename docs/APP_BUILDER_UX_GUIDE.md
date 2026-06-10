# App Builder UX Guide

This guide describes the Creator Panel App Builder at `/settings` and Overview at `/` after **PANEL-FE-08**.

## Overview dashboard (`/`)

The Overview page reads the same local draft as `/settings` and surfaces pilot readiness:

- **Readiness score** — derived from `buildSetupValidation` (9 scorable items; excludes `payments` and `backend`)
- **Setup progress** — same validation list with deep links to builder anchors
- **Next steps** — priority action cards (brand, design, products, texts, support, preview)
- **Summaries** — active design, enabled products, text override groups
- **Preview shortcuts** — key Mini App screens via `tenantPreview`
- **Demo metrics/funnel** — static mock data with disclaimer

Validation on `/settings` and readiness on `/` share the same helpers (`setupValidation.ts`, `productValidation.ts`). Overview does not block save or publish.

## Section structure

The builder is a single page with anchored sections:

| Anchor | Section | Purpose |
|--------|---------|---------|
| `#brand` | Бренд | Creator name, brand, app name, welcome and hero copy |
| `#design` | Дизайн | Visual design preset selection and per-design preview |
| `#preview` | Превью | Compact preview links; full tools on `/preview` |
| `#copy` | Тексты | Screen text overrides grouped by user-facing area |
| `#products` | Продукты и цены | Product cards, pricing, CTA, includes |
| `#support` | Поддержка | Support contact and legal URLs |
| `#payments` | Платежи | Demo-only payment placeholder |
| `#advanced` | Расширенные | Collapsed debug tools, JSON export, raw design id |

Navigation: sticky horizontal section tabs (`BuilderSectionNav`) scroll to each anchor.

## Local draft behavior

- Config is stored in browser localStorage key `astroguide-creator.tenant-config-draft`
- **Сохранить локально** writes the current form state to localStorage
- Dirty state is shown when the form differs from the last saved snapshot
- **Сбросить** clears localStorage and restores `DEFAULT_TENANT_RUNTIME_CONFIG`
- No backend persistence; badges clearly state **Локальный черновик** and **Backend не подключён**

## Design selection

- Designs come from `MINI_APP_DESIGN_CATALOG` in `@astro/api-contracts`
- Wireframe is labeled as a technical mode for structure checking
- Selecting a design updates `activeDesignId` in the local draft
- Per-design preview opens Mini App with `tenantPreview` query param

## Preview flow

1. Builder uses `encodeTenantPreviewConfig` to build preview URLs
2. **Открыть превью** opens the base Mini App URL with current draft
3. `#preview` section provides quick links to key screens (home, catalog, form, result, profile)
4. Full preview center with all screens is on `/preview`

Preview encoding semantics are unchanged from CONFIG/DESIGN packages.

## Product editor

Each canonical product type (`free`, `low_ticket_*`, `main_product`) has a collapsible card with:

- **Summary:** display name, price, visibility (Показан/Скрыт в Mini App), technical id, CTA preview
- **Validation hints:** non-blocking badges (Готово, Рекомендуется заполнить, Проверьте цену, Скрыт)
- **Editable fields:** name, price, currency, CTA labels, descriptions, includes list, how-it-works text, sort order, badge/recommendation tag

### Product visibility

- **Включён в Mini App** — product appears in catalog and preview
- **Отключён** — product is hidden from Mini App storefront; validation shows **Скрыт**

### Price and CTA impact on preview

- Price amount and label update product cards in Mini App preview after local save
- Free product (`free`) should have price `0`; paid products should have price `> 0`
- CTA labels appear on product cards and detail pages in preview

### Product validation (non-blocking)

Per-product checks in `productValidation.ts`:

- Empty title or CTA on enabled products
- Invalid price for free vs paid products
- Missing descriptions or fewer than 2 includes items

Global checks: at least 3 enabled products, `main_product` enabled.

Product type ids are not editable.

## Text overrides

Grouped by screen area with collapsible cards:

- **Главная** — home recommendations and popular products
- **Каталог** — catalog titles and footnotes
- **Форма** — birth data and questionnaire copy
- **Результат** — report result and upsell copy
- **Профиль** — profile section labels
- **Баланс** — balance, top-up, payment, history labels

Each group shows:

- Screen hint (where text appears in Mini App)
- Short description
- Russian field labels
- **Сбросить тексты группы** — clears local overrides for that group only

### Empty field behavior

When a text override field is empty:

1. Mini App uses text from the selected design preset
2. If design has no override, base default text from `DEFAULT_TENANT_RUNTIME_CONFIG` applies

Clearing a group does not change design or base copy — it only removes local override entries.

Data structure (`TenantCopyOverrides`) is unchanged.

## Payments placeholder

- Section title: **Платежи — демо-заглушка**
- Fields exist for future backend integration only
- No payment provider is connected
- Status validation always shows **Backend позже**

## Setup validation

`SetupValidationPanel` shows non-blocking recommendations:

- Brand and app name filled
- Design selected
- At least 3 active products; main product enabled
- CTA and prices valid for enabled products
- Texts reviewed (or recommendation to review)
- Support contact and legal links
- Payments and backend save marked as future work

## Frontend-only scope

The following are **not** connected:

- Backend tenant config save/publish
- Real payments, analytics, orders
- Account settings (see `/platform-settings` placeholder)

All product and text changes affect Mini App only through local draft + `tenantPreview` until backend is connected.

## What backend must later provide

- Persist `TenantRuntimeConfig` per tenant (products, copy overrides, brand)
- Validate product pricing and enabled state server-side
- Auth session tied to creator identity
- Payment provider integration and balance truth
- Publish flow replacing local-only draft
- Versioning/audit of product and text changes

## Pilot demo notes (PANEL-FE-08)

### Badge vocabulary

- **Builder pages** (`/settings`): `Локальный черновик`, `Backend не подключён`, `Preview доступно`
- **Preview page** (`/preview`): `Frontend demo`, `Локальный черновик`, `Backend не подключён`
- **Mock dashboards** (`/`, `/analytics`, `/finance`, `/orders`, `/platform-settings`): `Frontend demo`, `Backend не подключён`, `Данные демонстрационные` + amber banner

Shared constants live in `apps/creator-panel/src/config/demoPageLabels.ts`.

### Mobile builder tips

- Sticky section nav (`BuilderSectionNav`) and action bar (`BuilderActionBar`) stay visible while scrolling
- Main content has bottom padding on mobile so sticky bars do not cover the last fields
- Action buttons wrap on narrow screens; use horizontal scroll for section tabs if needed
- Save locally before opening preview on another device — draft is browser-local only

### Preview empty state

If no local draft has been saved, `/preview` shows a hint to configure and save in the constructor first.

See [`PILOT_CREATOR_PANEL_QA.md`](PILOT_CREATOR_PANEL_QA.md) for the full pilot checklist.
