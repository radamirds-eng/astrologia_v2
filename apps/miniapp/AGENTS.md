# AGENTS.md

## Instruction Sources

Future AI coding agents must follow:

1. Global Codex instructions.
2. This repository `AGENTS.md`.
3. `APP_SPEC.md`.
4. Any narrower folder-level `AGENTS.md` files added later.

When instructions conflict, the most specific applicable instruction wins.

## Product Rules

- Build only the mobile astrology reading app described in `APP_SPEC.md`.
- Keep the app reading-first.
- Do not turn the app into a product catalog.
- Do not create sales landing pages unless explicitly approved in a later spec.
- Do not add product or business concepts unless the current PR explicitly asks for them.
- Do not expose implementation details to users.
- Keep user-facing UI free of technical words.
- Do not expose technical implementation words in user-facing UI.
- Use warm, simple, personal copy.
- Preserve the V1 bottom navigation structure unless the spec changes.

## Scope Rules

- Keep changes small and focused.
- Do not do drive-by refactors.
- Do not add production dependencies without explicit instruction and justification.
- Do not add payment, dashboards, constructors, or backend features unless a later task explicitly asks for them.
- Use local demo state until backend integration is explicitly scoped.

## Layout And Design Rules

- Use mobile-first layout.
- Keep the app Telegram Mini App friendly.
- Build app screens, not marketing pages.
- Themes must change the app atmosphere, not the app structure.
- Use centralized theme configuration.
- Use centralized reading configuration.

## Copy Rules

- Do not show technical words in user-facing UI.
- Do not mention APIs, backend, models, tokens, prompts, local state, errors, stack traces, or implementation details to users.
- Prefer short, warm, human labels.

## Git Rules

- Always sync local `dev` with `origin/dev` before feature work.
- Stop if the local working tree is dirty. Report the dirty files and wait for instruction.
- Commit completed work to `dev`.
- Push completed work to `origin/dev`.
- Do not push to `main`.
- Do not merge to `main` without explicit approval.
- Report local checks and the expected remote CI result before finishing.

## Verification Rules

- Before finishing, run the repo's standard lint, typecheck, build, or closest equivalent.
- If no standard checks exist yet, state that clearly.
- Summarize files changed and confirm whether the work stayed inside scope.
