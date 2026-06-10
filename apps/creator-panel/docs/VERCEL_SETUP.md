# Vercel Setup

## Project Settings

- GitHub repo: `RadamirSS/astro-creator-panel`
- Framework Preset: `Next.js`
- Production Branch: `main`
- Development branch: `dev`
- Root Directory: empty/default
- Install Command: `pnpm install --frozen-lockfile`
- Build Command: `pnpm build`
- Output Directory: empty/default
- Environment variables: see `apps/creator-panel/.env.example` (demo mode works without secrets)

## Troubleshooting

If Vercel shows `404` after a Ready deployment, check the root and output directory settings.

Do not set the output directory to:

- `public`
- `dist`
- `out`
- `.next`
- `src/app`

The output directory should remain empty/default unless a future frontend implementation requires a documented change.
