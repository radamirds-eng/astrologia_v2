# Mini app design variants

This folder is the only safe place for future visual design variants.

## How to add a new design

1. Create `apps/miniapp/src/features/miniapp/designs/<design-id>/`
2. Add `tokens.ts` with `MiniAppDesignTokens`
3. Add `copy.ts` with optional `Partial<MiniAppCopy>` overrides
4. Add `layout.ts` with `Partial<MiniAppDesignLayout>` variants
5. Register the design in `apps/miniapp/src/features/miniapp/designs/registry.ts`
6. Add metadata to `packages/api-contracts/src/miniAppDesigns.ts` (`MINI_APP_DESIGN_CATALOG`) so Creator Panel can show the design card
7. Run validation:
   - `pnpm --filter @astro/api-contracts build`
   - `pnpm --filter @astro/miniapp lint`
   - `pnpm --filter @astro/miniapp typecheck`
   - `pnpm --filter @astro/miniapp build`
   - `pnpm --filter @astro/creator-panel lint`
   - `pnpm --filter @astro/creator-panel typecheck`
   - `pnpm --filter @astro/creator-panel build`

## Agent boundaries

Future design agents **may** touch:

- `apps/miniapp/src/features/miniapp/designs/<design-id>/**`
- `apps/miniapp/src/features/miniapp/designs/registry.ts`
- `packages/api-contracts/src/miniAppDesigns.ts` (catalog entry only)

Future design agents **must not** touch:

- `apps/miniapp/src/app/**`
- `apps/miniapp/src/features/miniapp/runtime.ts`
- `apps/miniapp/src/features/miniapp/state.ts`
- `apps/miniapp/src/features/miniapp/content.ts`
- `apps/creator-panel/src/**`
- `packages/api-contracts/src/tenantRuntime.ts`
- `backend/**`

Unless the task explicitly says otherwise.

## Design constraints

Design variants must not change:

- routes
- the 14-screen flow
- product matrix
- form fields
- support/legal logic
- backend contracts

## Text priority

1. tenant runtime config overrides (`TenantCopyOverrides`)
2. design copy preset (`copy.ts`)
3. canonical fallback copy (`content.ts`)

Empty tenant override fields fall through to design preset, then canonical.

## Layout presets

Each design's `layout.ts` uses `MiniAppDesignLayout` variants:

- `homeVariant`
- `catalogVariant`
- `productDetailVariant`
- `resultVariant`
- `profileVariant`

Pages consume layout via `getMiniAppLayout()` in `runtime.ts` and apply safe CSS class hooks such as `miniapp-layout-home-<variant>`.

## Preview

- Tenant preview: query param `tenantPreview` (full tenant config from Creator Panel)
- Design preview override: query param `miniappDesign` when `allowPreviewOverride` is true
