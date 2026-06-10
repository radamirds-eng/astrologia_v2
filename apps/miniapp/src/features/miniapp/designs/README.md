# Mini app design variants

This folder is the only safe place for future visual design variants.

To add a new visual design:
1. Create `apps/miniapp/src/features/miniapp/designs/<design-id>/tokens.ts`
2. Optionally add `copy.ts`, `layout.ts`, and a local `README.md`
3. Export a `MiniAppDesign` object or partial design parts
4. Register the design in `apps/miniapp/src/features/miniapp/designs/registry.ts`

Future design agents may touch only:
- `apps/miniapp/src/features/miniapp/designs/<design-id>/**`
- `apps/miniapp/src/features/miniapp/designs/registry.ts`

They must not touch:
- `apps/miniapp/src/app/**`
- `apps/miniapp/src/features/miniapp/content.ts`
- `apps/miniapp/src/features/miniapp/state.ts`
- `apps/miniapp/src/components/**`
- `backend/**`
- `apps/creator-panel/**`

Design variants must not change:
- routes
- the 14-screen flow
- product matrix
- form fields
- support/legal logic
- backend contracts

Text priority is:
1. tenant runtime config overrides
2. design copy preset
3. canonical fallback copy

Layout presets live in each design's `layout.ts` and use `MiniAppDesignLayout` variants:
- `homeVariant`, `catalogVariant`, `productDetailVariant`, `resultVariant`, `profileVariant`

Tenant preview uses query param `tenantPreview`. Design preview override uses `miniappDesign` when `allowPreviewOverride` is true.
