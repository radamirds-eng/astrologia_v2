# App Builder UX Guide

This guide describes the Creator Panel App Builder at `/settings` after **PANEL-FE-02**.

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

- Each canonical product type has a collapsible card
- Shows display name, product type id (technical), enabled state, price, currency, CTA labels
- Disabled products are hidden in Mini App preview
- Product type ids are not editable

## Text overrides

- Grouped by: Главная, Каталог, Форма, Результат, Профиль, Баланс
- Empty fields fall back to design copy or base defaults
- Data structure (`TenantCopyOverrides`) is unchanged

## Payments placeholder

- Section title: **Платежи — демо-заглушка**
- Fields exist for future backend integration only
- No payment provider is connected
- Status validation always shows **Backend позже**

## Setup validation

`SetupValidationPanel` shows non-blocking recommendations:

- Brand and app name filled
- Design selected
- At least 3 active products
- Support contact and legal links
- Payments and backend save marked as future work

## Frontend-only scope

The following are **not** connected:

- Backend tenant config save/publish
- Real payments, analytics, orders
- Account settings (see `/platform-settings` placeholder)

## What backend must later provide

- Persist `TenantRuntimeConfig` per tenant
- Auth session tied to creator identity
- Payment provider integration and balance truth
- Publish flow replacing local-only draft
- Validation of legal URLs and product pricing against business rules
