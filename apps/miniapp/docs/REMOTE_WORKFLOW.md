# Remote Development Workflow

This project is designed for remote mobile development through Codex Mobile connected to a Mac host.

## Working Model

- Codex Mobile sends prompts to Codex running on the Mac.
- Codex must work only in `/Users/Radamir/Projects/astro-reading-app`.
- `dev` is the working branch.
- `main` is stable only.
- Completed packages of work must be committed and pushed to `origin/dev`.
- Codex must not push to `main`.

## Before Starting Work

Codex should:

1. Confirm it is working in `/Users/Radamir/Projects/astro-reading-app`.
2. Confirm the current branch is `dev`.
3. Sync local `dev` with `origin/dev`.
4. Stop if the local working tree is dirty.
5. Read `AGENTS.md`, `APP_SPEC.md`, and the current task.

If the working tree is dirty, Codex must report the dirty files and wait for the next instruction before changing code.

## During Work

- Keep changes small and focused.
- Follow the current task scope.
- Do not create the frontend app until a task explicitly asks for it.
- Do not install dependencies until a task explicitly asks for them.
- Do not add product, business, payment, dashboard, catalog, or sales-page concepts unless the current task explicitly asks for them.
- Keep future UI reading-first and mobile-first.
- Keep user-facing UI free of technical implementation words.

## Checks And CI

GitHub Actions is the source of truth for install, lint, typecheck, and build after `package.json` exists.

For OPS-0, the repository may be docs-only. CI must pass by skipping frontend checks when `package.json` does not exist.

Once the frontend app exists, the CI workflow is expected to run:

- `pnpm install --frozen-lockfile`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm build`

If CI is red, the next task must be a fix task, not a feature task.

If the local Codex sandbox blocks install, lint, typecheck, or build, Codex must report that clearly and rely on GitHub Actions after pushing the branch.

## Visual QA

Vercel Preview is used for visual QA after the frontend app exists.

Codex must not claim visual QA unless a human reviewed the Vercel Preview. Codex may report that a preview is expected or available, but human review is required before saying the app visually passed.

## Finish Criteria

Before finishing a task, Codex should report:

- Files created or changed.
- Local checks run and their result.
- Expected GitHub Actions behavior.
- Whether a Vercel Preview should be available.
- Any blocked local checks or push failures.
