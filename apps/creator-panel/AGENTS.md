# Repository Agent Instructions

These instructions apply to the `astro-creator-panel` repository.

## Scope

- Build only the Creator Panel frontend in this repository.
- Keep the Creator Panel separate from the audience Mini App.
- Do not modify `astro-reading-app`.
- Do not create a nested Git repository.
- Do not convert this project into a monorepo unless explicitly scoped later.

## Current Foundation Phase

- Do not create the Next.js app yet unless explicitly requested.
- Do not install dependencies unless explicitly requested and justified.
- Do not create `package.json` during the docs-only phase.
- Do not implement UI during the docs-only phase.

## Boundaries

- Do not implement backend code in this repository.
- Do not implement real payments.
- Do not add payment SDKs.
- Do not add auth providers unless explicitly scoped.
- Do not add real Telegram bot logic.
- Do not create a constructor or admin super-panel unless explicitly scoped.
- Use local demo adapters later until backend integration is scoped.

## Workflow

- Work on `dev`.
- Do not push to `main`.
- Stop before work if the tree is dirty.
- Run the repo checks before finishing. During the docs-only phase, run the closest available checks and confirm no `package.json` exists.
- Keep changes focused on the requested task. Do not do drive-by refactors.
