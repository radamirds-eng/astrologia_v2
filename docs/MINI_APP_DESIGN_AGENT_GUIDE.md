# Mini App Design Agent Guide

This guide defines what future design agents may change when adding visual presets to the Astro Platform Mini App.

## Primary documentation

See the canonical design folder guide:

- [`apps/miniapp/src/features/miniapp/designs/README.md`](../apps/miniapp/src/features/miniapp/designs/README.md)

## Quick checklist: add a new design

1. Create `apps/miniapp/src/features/miniapp/designs/<design-id>/`
2. Add `tokens.ts`, `copy.ts`, `layout.ts`
3. Register in `apps/miniapp/src/features/miniapp/designs/registry.ts`
4. Add catalog metadata in `packages/api-contracts/src/miniAppDesigns.ts`
5. Run package validation commands

## Catalog sync requirement

Creator Panel design cards read from `MINI_APP_DESIGN_CATALOG` in api-contracts. The Mini App runtime reads full design objects from `registry.ts`.

When adding a design, update **both**:

- `apps/miniapp/src/features/miniapp/designs/registry.ts`
- `packages/api-contracts/src/miniAppDesigns.ts`

The `id` values must match.

## Forbidden areas

Do not modify these unless explicitly requested:

- `apps/miniapp/src/app/**`
- `apps/miniapp/src/features/miniapp/runtime.ts`
- `apps/miniapp/src/features/miniapp/state.ts`
- `apps/miniapp/src/features/miniapp/content.ts`
- `apps/creator-panel/src/**`
- `packages/api-contracts/src/tenantRuntime.ts`
- `backend/**`

## Layout hooks

Pages already expose structural hooks via `getMiniAppLayout()`:

- Home: `miniapp-layout-home-<homeVariant>`
- Catalog: `miniapp-layout-catalog-<catalogVariant>`
- Product detail: `miniapp-layout-product-detail-<productDetailVariant>`
- Result: `miniapp-layout-result-<resultVariant>`
- Profile: `miniapp-layout-profile-<profileVariant>`

Future designs may style these variants without changing page business logic.

## Text overrides

Tenant copy overrides from Creator Panel take priority over design copy presets. Design agents should provide sensible defaults in `copy.ts`, knowing tenants can override common screen texts from the panel.
