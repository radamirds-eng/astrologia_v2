# Agent Development Rules

Rules for Cursor, Codex, and other AI agents working in this monorepo.

## Architecture

- Keep frontend apps separated: `apps/miniapp` and `apps/creator-panel` are distinct clients.
- The backend lives in `backend/` — never inside a frontend app.
- One platform backend serves miniapp, creator panel, future admin panel, and webhooks.
- Shared API types live in `packages/api-contracts`.

## Scope Discipline

- Do not refactor product UI during infrastructure tasks.
- Do not merge miniapp and creator panel into one frontend app.
- Do not implement backend business logic unless explicitly requested.
- Do not expose secrets in frontend env variables or committed files.

## Data Ownership

- Backend is the source of truth for payments, reports, tenants, and analytics.
- Frontend demo/local data must be clearly separated from backend-connected mode.
- Creator panel finance data is display-only until backend integration exists.

## Development Workflow

- Every PR must run CI checks: install, lint, typecheck, build, backend tests.
- Prefer minimal, focused diffs that match existing conventions.
- Output changed files and verification results in task summaries.
- Document known limitations honestly — do not hide technical debt.

## Backend Namespaces

- `/api/miniapp/*` — end-user mini app
- `/api/creator/*` — creator panel
- `/api/admin/*` — internal admin (future)
- `/api/webhooks/*` — Telegram and payment webhooks (future)

## Forbidden During Infra Tasks

- Changing visual design or product flows without explicit request
- Deleting source code
- Putting backend code inside `apps/`
- Creating production readiness claims without verification
