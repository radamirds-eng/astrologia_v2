# Backend Contract Notes

All contracts in this document are provisional. The future C# backend is the source of truth for real data, authentication, Telegram validation, analytics, payment state, finance state, and persistence.

The frontend should start with local demo adapters later, then integrate with these contracts only after backend scope is confirmed.

## Auth

Auth is future-only. The exact auth method is pending backend decision.

## Creator

- `GET /v1/creator/me`
- `PATCH /v1/creator/me`

## Overview

- `GET /v1/creator/overview?period=7d`

## Analytics

- `GET /v1/creator/analytics/funnel?from=&to=`
- `GET /v1/creator/analytics/events?from=&to=`

## Audience

- `GET /v1/creator/audience?cursor=&limit=`
- `GET /v1/creator/audience/{userId}`

## Readings

- `GET /v1/creator/readings/modes`
- `GET /v1/creator/readings/recent`

## Finance

- `GET /v1/creator/finance/summary`
- `GET /v1/creator/finance/payments`
- `GET /v1/creator/finance/payouts`

## Integration

- `GET /v1/creator/integration`
- `PATCH /v1/creator/integration`

## Implementation Notes

- The frontend must not treat demo data as backend truth.
- The frontend must not calculate real balances as the source of truth.
- Payment and payout state must come from the backend.
- Private secrets must remain backend-only.
