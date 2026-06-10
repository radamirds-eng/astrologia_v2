# Creator Panel Agent Instructions

These instructions apply to `apps/creator-panel` in the Astro Platform monorepo.

## Scope

- Build only the Creator Panel frontend in `apps/creator-panel`.
- Keep the Creator Panel separate from `apps/miniapp`.
- Do not put backend code in this app — backend lives in `backend/`.
- Do not create a nested Git repository.

## Boundaries

- Do not implement backend code in this app.
- Do not implement real payments.
- Do not add payment SDKs.
- Do not add auth providers unless explicitly scoped.
- Do not add real Telegram bot logic.
- Do not create a constructor or admin super-panel unless explicitly scoped.
- Use demo adapters until backend integration is scoped (`NEXT_PUBLIC_DATA_SOURCE=demo`).

## Workflow

- Run checks before finishing: `pnpm --filter @astro/creator-panel lint`, `typecheck`, `build`.
- Keep changes focused on the requested task. Do not do drive-by refactors.
- Do not redesign UI during infrastructure tasks.
