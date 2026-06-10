# Telegram Mini App Funnel

This document describes the planned Telegram funnel for the astrology reading app. It is a product and integration outline for future backend work; the current frontend only detects Telegram WebApp, reads `start_param` when available, and stores a safe launch shell.

## A. User Acquisition Path

1. The astrologer posts a link, ad, story, or channel message.
2. The user opens the Telegram bot.
3. The bot sends a warm welcome message and explains that the first reading starts in the Mini App.
4. The user taps a button that opens the Mini App.
5. The Mini App opens the reading flow, ideally at `/reading?mode=free-start`.
6. The user enters birth data and receives a free reading.
7. The user saves the reading locally during the prototype phase.
8. Later, the bot can send a careful follow-up if the user has consented to notifications.

## B. Future Bot Commands

- `/start` - welcome and open the Mini App.
- `/reading` - start or continue a reading.
- `/my_readings` - open saved readings.
- `/style` - open app style selection.
- `/help` - explain the reading flow and support options.

## C. Mini App Entry URLs

- `/`
- `/reading`
- `/reading?mode=free-start`
- `/reading?mode=compatibility-lite`

## D. Frontend Responsibilities

- Detect whether the app is running inside Telegram WebApp.
- Read `start_param` when Telegram provides it.
- Store only a safe Telegram user shell and a boolean that raw init data exists.
- Collect birth data for one-person and compatibility readings.
- Create a local reading request during the prototype phase.
- Show the structured reading result.
- Store the reading locally during the prototype phase.

## E. Future Backend Responsibilities

- Validate raw Telegram `initData` server-side before trusting identity.
- Identify the Telegram user.
- Persist users, requests, readings, and notification preferences.
- Generate real structured readings.
- Send bot follow-ups when consent exists.
- Handle full or deeper reading unlocks later.
- Store notification and data consent records.

## F. Vercel Env

- `NEXT_PUBLIC_APP_URL` - public app URL, safe for client code.
- `NEXT_PUBLIC_TELEGRAM_BOT_USERNAME` - public bot username, safe for client code.
- `TELEGRAM_BOT_TOKEN` - server-only if Next.js handles webhooks; never use a `NEXT_PUBLIC_` prefix.
- `TELEGRAM_WEBHOOK_SECRET` - server-only webhook secret.

## G. Important Security

- The bot token must never be used in client components.
- Do not put `TELEGRAM_BOT_TOKEN` in any `NEXT_PUBLIC_` variable.
- Raw Telegram `initData` must be validated server-side before trusting user identity.
- The frontend currently does not validate `initData`; it only detects Telegram WebApp and `start_param`.
- If the C# backend owns Telegram, the bot token and webhook live on the backend, not the Vercel frontend project.
