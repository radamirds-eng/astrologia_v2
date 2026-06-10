# Creator Panel Product Spec

## Purpose

The Creator Panel is a frontend dashboard for astrologers, bloggers, and creators who use the astrology Mini App to monetize and understand their audience.

It helps a creator understand:

- how many users opened the Mini App
- how many users started a reading
- how many users completed a reading
- which reading modes perform best
- how many users saved readings
- how many users clicked deeper or full reading CTAs
- future payment and revenue metrics
- creator balance and payout states
- Telegram entry performance
- app integration status

The Creator Panel is not the end-user Mini App, not a constructor, not an admin super-panel, not a backend, and not a real payment system.

## Primary Users

### Creator

An astrologer, blogger, or creator who uses the panel to track audience activity, reading performance, revenue placeholders, and integration settings.

### Internal Operator

A project owner may later review creator performance, but internal operator tools are not part of V1.

## Navigation

The dashboard navigation must include:

- Overview
- Analytics
- Audience
- Readings
- Finance
- Settings
- Integration

Use English route names and code identifiers. User-facing UI copy can be Russian later.

## Data Ownership

The frontend may use local demo adapters until backend integration is scoped. The platform backend in `backend/` (Python FastAPI) is the source of truth for real data, auth, payments, Telegram validation, analytics, and persistence.

## Frontend Contract Models

These models describe contract-level frontend shapes. They are provisional and may change when the platform backend contract is finalized.

### CreatorProfile

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | Creator identifier. |
| `displayName` | string | Public creator name. |
| `brandName` | string | Creator brand or project name. |
| `appName` | string | Mini App display name. |
| `telegramBotUsername` | string optional | Linked Telegram bot username. |
| `miniAppUrl` | string optional | Public Mini App URL. |
| `activeThemeId` | string | Active theme identifier. |
| `enabledReadingModeIds` | string[] | Enabled reading modes. |
| `createdAt` | string | ISO timestamp. |
| `updatedAt` | string | ISO timestamp. |

### CreatorMetricSummary

| Field | Type | Notes |
| --- | --- | --- |
| `period` | string | Summary period, such as `today`, `7d`, or `30d`. |
| `miniAppOpens` | number | Mini App open count. |
| `readingStarts` | number | Reading start count. |
| `readingSubmissions` | number | Submitted reading count. |
| `readingReady` | number | Ready reading count. |
| `savedReadings` | number | Saved reading count. |
| `fullReadingClicks` | number | Deeper or full reading CTA clicks. |
| `paymentStarts` | number | Payment starts. |
| `paidOrders` | number | Paid order count. |
| `grossRevenue` | number | Gross revenue display value. |
| `creatorBalance` | number | Creator balance display value. |
| `conversionRate` | number | Summary conversion rate. |

### FunnelStepMetric

| Field | Type | Notes |
| --- | --- | --- |
| `step` | string | Funnel step identifier. |
| `count` | number | Event or user count at this step. |
| `previousStepConversionRate` | number optional | Conversion from the prior step. |
| `totalConversionRate` | number optional | Conversion from the first step. |

### AudienceUser

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | Audience user identifier. |
| `source` | string | `web`, `telegram`, or `unknown`. |
| `telegramUserId` | string optional | Telegram user identifier. |
| `telegramUsername` | string optional | Telegram username. |
| `displayName` | string optional | User display name. |
| `contactMethod` | string | Best available contact method. |
| `firstSeenAt` | string | ISO timestamp. |
| `lastSeenAt` | string | ISO timestamp. |
| `lastReadingModeId` | string optional | Last used reading mode. |
| `readingsCount` | number | Total readings count. |
| `savedReadingsCount` | number | Saved readings count. |
| `paymentCount` | number | Paid payment count. |
| `status` | string | Lead or user status. |

### ReadingModeMetric

| Field | Type | Notes |
| --- | --- | --- |
| `modeId` | string | Reading mode identifier. |
| `titleRu` | string | Russian display title. |
| `starts` | number | Starts count. |
| `submissions` | number | Submissions count. |
| `ready` | number | Ready readings count. |
| `saved` | number | Saved readings count. |
| `fullClicks` | number | Full reading CTA clicks. |
| `paidOrders` | number | Paid order count. |
| `conversionRate` | number | Mode conversion rate. |

### PaymentRecord

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | Payment identifier. |
| `userId` | string | Audience user identifier. |
| `readingModeId` | string | Reading mode identifier. |
| `amount` | number | Payment amount in major currency units unless backend specifies otherwise. |
| `currency` | string | ISO currency code. |
| `status` | string | Payment status. |
| `provider` | string | Payment provider name. |
| `createdAt` | string | ISO timestamp. |
| `paidAt` | string optional | ISO timestamp. |
| `refundedAt` | string optional | ISO timestamp. |

### PayoutRecord

| Field | Type | Notes |
| --- | --- | --- |
| `id` | string | Payout identifier. |
| `creatorId` | string | Creator identifier. |
| `amount` | number | Payout amount. |
| `currency` | string | ISO currency code. |
| `status` | string | Payout status. |
| `requestedAt` | string | ISO timestamp. |
| `paidAt` | string optional | ISO timestamp. |

### CreatorFinanceSummary

| Field | Type | Notes |
| --- | --- | --- |
| `grossRevenue` | number | Gross revenue display value. |
| `platformFee` | number | Platform fee display value. |
| `creatorShare` | number | Creator share display value. |
| `availableBalance` | number | Available balance display value. |
| `pendingBalance` | number | Pending balance display value. |
| `paidOut` | number | Paid out display value. |
| `refunds` | number | Refund display value. |
| `currency` | string | ISO currency code. |

### IntegrationStatus

| Field | Type | Notes |
| --- | --- | --- |
| `audienceAppUrl` | string | Audience Mini App URL. |
| `telegramBotUsername` | string | Telegram bot username. |
| `miniAppConfigured` | boolean | Whether Mini App configuration is complete. |
| `backendConnected` | boolean | Whether backend API is connected. |
| `webhookConfigured` | boolean | Whether webhook ownership is configured. |
| `paymentsConfigured` | boolean | Whether payment integration is configured. |
