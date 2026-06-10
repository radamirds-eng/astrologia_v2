# Astro Reading App

Astro Reading App is a mobile-first astrology reading app where a user chooses a reading direction, enters birth data, receives a personal reading, saves it, and can return to it later.

## Current Phase

PR-3 turns the prototype into a professional app skeleton with reading modes, structured reading data, local repositories, reading lifecycle statuses, and a Telegram Mini App foundation.

Visual design is still prototype-level. Cursor will handle professional visual design, visual themes, cards, buttons, animations, and polish later. Codex handles structure, app flow, and integration foundations.

## Local Development

```bash
pnpm install
pnpm dev
```

Checks:

```bash
pnpm lint
pnpm typecheck
pnpm build
```

## Routes

- `/` - Home and free reading entry
- `/reading` - reading mode selector and birth data form
- `/reading/loading` - local reading lifecycle/loading step
- `/reading/result` - current or latest reading result
- `/reading/result/[readingId]` - saved reading by id
- `/readings` - saved readings
- `/style` - theme selection
- `/profile` - profile, source, contact, birth data, and notification shell

Bottom navigation remains: Home, Reading, My Readings, Style, Profile.

## Reading Modes

Reading modes are app modes, not storefront products:

- `free-start` - Первый бесплатный разбор
- `personality-code` - Код личности
- `money-code` - Код денег
- `relationships-code` - Код отношений
- `compatibility-lite` - Совместимость

Compatibility mode collects birth data for two people. Other modes collect one person's birth data.

## Local Prototype Behavior

The app uses localStorage through repository adapters. The frontend creates a `ReadingRequest`, moves it through `draft`, `submitted`, `processing`, and `ready`, then creates a structured `ReadingResult` locally. Saved readings are stored locally and shown in My Readings.

No real backend calls are made in this phase.

## Telegram Mini App Foundation

The frontend safely detects Telegram WebApp in the browser, reads a safe launch shell, stores source context, and never exposes raw bot secrets in client code. Telegram `initData` validation is intentionally not implemented yet.

See `docs/TELEGRAM_MINI_APP_FUNNEL.md`.

## Environment Variables

See `.env.example`.

- `NEXT_PUBLIC_APP_URL` - safe for browser
- `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME` - safe for browser
- `NEXT_PUBLIC_DEFAULT_READING_MODE` - safe for browser
- `TELEGRAM_BOT_TOKEN` - server-only
- `TELEGRAM_WEBHOOK_SECRET` - server-only

If the C# backend owns the Telegram bot, bot secrets belong to the backend environment.

## Future Backend Integration

The local repositories are intended to be replaced by a C# backend adapter later without rewriting pages. Provisional endpoint notes live in `docs/BACKEND_CONTRACT_NOTES.md`.

## Intentionally Not Implemented

- Payment or checkout
- Auth providers
- Real backend calls
- Telegram webhook handling
- Telegram `initData` validation
- External analytics
- Dashboard, admin, constructor, product catalog, or sales landing pages
