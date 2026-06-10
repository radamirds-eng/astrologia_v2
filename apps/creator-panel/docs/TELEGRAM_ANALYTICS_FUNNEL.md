# Telegram Analytics Funnel

This document lists analytics events expected from the audience app and platform backend. The Creator Panel consumes aggregated metrics and event-derived summaries; the platform backend in `backend/` owns event validation and persistence.

## Expected Events

- `bot_started`
- `mini_app_opened`
- `reading_mode_viewed`
- `reading_started`
- `reading_submitted`
- `reading_processing_started`
- `reading_ready`
- `reading_saved`
- `full_reading_clicked`
- `payment_started`
- `payment_paid`
- `payment_failed`
- `notification_opt_in`
- `return_visit`

## Event Fields

| Field | Type | Notes |
| --- | --- | --- |
| `eventId` | string | Unique event identifier. |
| `creatorId` | string | Creator identifier. |
| `appId` | string | App identifier. |
| `userId` | string | Audience user identifier. |
| `telegramUserId` | string optional | Telegram user identifier. |
| `source` | string | Traffic or entry source. |
| `readingModeId` | string optional | Reading mode identifier. |
| `readingRequestId` | string optional | Reading request identifier. |
| `readingResultId` | string optional | Reading result identifier. |
| `paymentId` | string optional | Payment identifier. |
| `createdAt` | string | ISO timestamp. |
| `metadata` | object optional | Backend-owned extra event metadata. |

## Funnel Steps

- Telegram bot start
- Mini App opened
- Reading mode viewed
- Reading started
- Reading submitted
- Reading processing started
- Reading ready
- Reading saved
- Full reading clicked
- Payment started
- Payment paid or failed
- Notification opt-in
- Return visit
