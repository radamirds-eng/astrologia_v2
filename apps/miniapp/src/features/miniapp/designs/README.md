# Mini App Designs

This folder contains the visual design architecture for `apps/miniapp`.

## Default active design

- `wireframe`

## Safe workflow for future design agents

To add a new visual design:

1. Create `designs/<design-id>/tokens.ts`
2. Export a `MiniAppDesign` object from that file
3. Register it in [`registry.ts`](./registry.ts)
4. If the design truly needs extra local styling, keep it inside `designs/<design-id>/`
5. Do not edit screens, routes, product content, form flow, backend logic, creator panel, or dashboard

## Files design agents may touch

- `apps/miniapp/src/features/miniapp/designs/<design-id>/**`
- `apps/miniapp/src/features/miniapp/designs/registry.ts`

## Files design agents must not change for visual-only work

- `apps/miniapp/src/features/miniapp/content.ts`
- `apps/miniapp/src/app/**` route logic
- `apps/miniapp/src/features/miniapp/state.ts`
- backend files
- creator panel files

## Why this exists

The mini app structure, product matrix, forms, and screen flow are fixed by the approved Astroguide wireframe. Future design work must change tokens and design-local assets only, so visual experiments cannot break the product matrix or navigation.
