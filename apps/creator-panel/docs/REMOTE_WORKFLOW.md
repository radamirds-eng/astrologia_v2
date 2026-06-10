# Remote Workflow

## Repository

- Canonical local path: `/Users/Radamir/Projects/astro-creator-panel`
- GitHub repo: `RadamirSS/astro-creator-panel`
- Working branch: `dev`
- Stable branch: `main`

## Rules

- Work only in `/Users/Radamir/Projects/astro-creator-panel`.
- Work on `dev`.
- Stop if the tree is dirty before work.
- Commit and push only to `origin/dev`.
- Never push to `main`.
- GitHub Actions is the source of truth for automated checks.
- Vercel Preview is the source of truth for visual QA after the frontend exists.
- If CI is red, the next task must be a fix task.
- Do not claim visual QA without human review.

## Notes

This repository is separate from `astro-reading-app`. Do not create the Creator Panel inside the audience app folder, do not use a nested Git repository, and do not move to a monorepo unless that architecture decision is explicitly changed later.
