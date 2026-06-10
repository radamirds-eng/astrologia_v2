# Backend Contract Notes

These notes are provisional and describe the likely C# backend boundary. The current frontend still uses local demo repositories.

## Shared Shapes

```json
{
  "birthData": {
    "name": "Анна",
    "birthDate": "1994-05-12",
    "birthTime": "08:30",
    "birthPlace": "Москва"
  },
  "compatibilityData": {
    "firstPerson": { "name": "Анна", "birthDate": "1994-05-12" },
    "secondPerson": { "name": "Илья", "birthDate": "1991-10-03" }
  }
}
```

## 1. POST /v1/readings/requests

Purpose: create a reading request.

Input:

```json
{
  "modeId": "free-start",
  "birthData": { "name": "Анна", "birthDate": "1994-05-12" },
  "compatibilityData": null,
  "source": "telegram",
  "telegramInitDataRef": "server-side-reference"
}
```

Output:

```json
{
  "requestId": "request_123",
  "status": "submitted"
}
```

## 2. GET /v1/readings/requests/{requestId}

Purpose: get request status.

Output:

```json
{
  "requestId": "request_123",
  "status": "processing",
  "progressLabel": "Готовим личный вывод"
}
```

## 3. GET /v1/readings/results/{readingId}

Purpose: get structured reading result.

Output:

```json
{
  "id": "reading_123",
  "requestId": "request_123",
  "modeId": "free-start",
  "focus": "general",
  "status": "ready",
  "accessLevel": "free",
  "titleRu": "Первый разбор для Анны",
  "subtitleRu": "Ты получишь ясный личный вывод без давления.",
  "summaryRu": "Главный вывод...",
  "blocks": [
    {
      "id": "main-insight",
      "titleRu": "Главный вывод",
      "bodyRu": "...",
      "tone": "supportive",
      "accessLevel": "free",
      "order": 1
    }
  ],
  "actions": [
    { "id": "save", "labelRu": "Сохранить разбор", "type": "save" }
  ],
  "createdAt": "2026-05-30T12:00:00.000Z",
  "updatedAt": "2026-05-30T12:00:00.000Z",
  "saved": false
}
```

## 4. POST /v1/readings/{readingId}/save

Purpose: save a reading for the current user. Saving does not change lifecycle status; a saved reading remains `status: "ready"` with `saved: true`.

Output:

```json
{ "readingId": "reading_123", "status": "ready", "saved": true }
```

## 5. GET /v1/users/me/readings

Purpose: list user readings.

Output:

```json
{
  "items": [
    { "id": "reading_123", "modeId": "free-start", "status": "ready", "titleRu": "Первый разбор для Анны", "summaryRu": "...", "saved": true }
  ]
}
```

## 6. GET /v1/users/me

Purpose: get profile.

Output:

```json
{
  "id": "user_123",
  "displayName": "Анна",
  "contactMethod": "telegram",
  "source": "telegram",
  "notificationsEnabled": false
}
```

## 7. PATCH /v1/users/me

Purpose: update profile, contact, birth data, or notification settings.

Input:

```json
{
  "contactMethod": "telegram",
  "notificationsEnabled": true,
  "birthData": { "name": "Анна", "birthDate": "1994-05-12" }
}
```

## 8. POST /v1/telegram/validate

Purpose: validate raw Telegram `initData` server-side. The frontend does not validate it.

Input:

```json
{ "initData": "raw-init-data-from-telegram" }
```

Output:

```json
{ "valid": true, "telegramUserId": 123456789 }
```

## 9. POST /v1/telegram/webhook

Purpose: receive bot updates if the backend owns the Telegram bot. If the C# backend owns Telegram, the bot token and webhook live there, not in frontend Vercel env.

Security: use `TELEGRAM_WEBHOOK_SECRET` or an equivalent secret header. Never expose the bot token through `NEXT_PUBLIC_` variables.
