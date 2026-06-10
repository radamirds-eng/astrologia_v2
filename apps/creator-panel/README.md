# Astro Creator Panel

Frontend documentation and operational foundation for the Creator Panel.

The Creator Panel is a separate frontend dashboard for astrologers, bloggers, and creators who use the astrology Mini App to monetize and understand their audience. It is separate from `astro-reading-app` and must remain a separate repository and Vercel project.

## Current Phase

This repository is in a docs-only foundation phase.

- No Next.js app has been created yet.
- No dependencies have been installed.
- No UI has been implemented.
- No backend, auth, Telegram bot logic, or payments have been implemented.

The future backend is expected to be C# and will own real data, authentication, Telegram validation, analytics persistence, payment provider integration, and financial truth.

## Branch Model

- `main` is the stable production branch.
- `dev` is the working branch for active development.
- Changes should be committed and pushed to `origin/dev`.
- Never push directly to `main`.

## Planned Routes

The initial Creator Panel navigation will include:

- `/overview`
- `/analytics`
- `/audience`
- `/readings`
- `/finance`
- `/settings`
- `/integration`

Detailed route notes are in [docs/CREATOR_PANEL_ROUTES.md](docs/CREATOR_PANEL_ROUTES.md).

## Backend Boundary

This repository is frontend-only. The future C# backend will provide:

- creator profiles
- analytics and funnel metrics
- audience records
- reading performance data
- finance summaries
- payment and payout records
- integration status
- authentication and authorization

Provisional backend contract notes are in [docs/BACKEND_CONTRACT_NOTES.md](docs/BACKEND_CONTRACT_NOTES.md).

## Finance And Payments

Finance and payment data shown by the Creator Panel is display-only until the backend exists. The frontend must not calculate real balances as the source of truth and must not store private payment secrets.

Finance placeholders are documented in [docs/FINANCE_AND_PAYMENTS_MODEL.md](docs/FINANCE_AND_PAYMENTS_MODEL.md).

## Vercel And GitHub Workflow

GitHub Actions is the source of truth for automated checks. Vercel Preview will become the source of truth for visual QA after the frontend exists, but visual QA must not be claimed without human review.

Vercel setup notes are in [docs/VERCEL_SETUP.md](docs/VERCEL_SETUP.md), and remote workflow rules are in [docs/REMOTE_WORKFLOW.md](docs/REMOTE_WORKFLOW.md).
