# Astro Reading App V1 Product Spec

## Product Summary

Astro Reading App is a mobile-first astrology reading app. A user opens the app from web or Telegram Mini App, chooses a reading direction, enters birth data, receives a personal astrology reading, saves it, and can return to saved readings later.

The app should feel calm, personal, and useful from the first screen. It must feel like an app, not a marketing site, product catalog, dashboard, or admin tool.

## Core User Journey

1. Open the app from web or Telegram.
2. See a clear entry into the first free reading.
3. Choose a reading direction if desired.
4. Enter birth data.
5. For compatibility, enter birth data for two people.
6. Wait while the reading is prepared.
7. Receive a structured reading result.
8. Save or view the reading later.
9. Change the visual theme of the app.

## Reading Modes

Reading modes are app modes, not products.

- Первый бесплатный разбор
- Код личности
- Код денег
- Код отношений
- Совместимость

The future business flow may allow a free reading to lead into a deeper reading later, but V1 does not include payment, checkout, or auth.

## V1 Design Principles

- Mobile-first.
- Telegram Mini App friendly.
- App-like, not landing-page-like.
- Reading-first, not catalog-first.
- User-facing copy is warm and simple.
- No technical words in the UI.
- Themes change the app atmosphere, not the app structure.

## Navigation

Use bottom navigation with five destinations:

- Home
- Reading
- My Readings
- Style
- Profile

## Primary Screens

### Home

Purpose:

- Welcome the user.
- Show app identity.
- Provide the primary CTA: start the first free reading.
- Show Telegram source awareness when opened from Telegram.
- Show the latest saved reading if one exists.

### Reading

Purpose:

- Let the user choose a reading direction.
- Collect birth data for one-person modes.
- Collect both people's birth data for compatibility.
- Let the user choose a simple contact method shell.

### Loading

Purpose:

- Move a reading request through a soft preparation state.
- Keep the experience gentle and non-technical.

### Reading Result

Purpose:

- Show structured reading blocks.
- Let the user save the reading.
- Offer a soft deeper-reading placeholder without payment or checkout.

### My Readings

Purpose:

- List saved readings.
- Open saved readings by id.
- Show an empty state when none exist.

### Style

Purpose:

- Let the user switch app style.
- Theme changes should not alter navigation, screen structure, or core flows.

### Profile

Purpose:

- Show a user/contact shell.
- Show birth data summary.
- Show source, selected theme, notification preference, and latest reading shortcut.

## Backend Direction

V1 uses local demo state. A future C# backend should own persistence, Telegram validation, real reading generation, user identity, notifications, and future deeper-reading unlocks.
