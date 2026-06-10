# Finance And Payments Model

The Creator Panel shows finance data only. The platform backend in `backend/` owns payment truth, balance truth, provider integration, refunds, payout state, and private secrets.

Until the backend exists, the frontend can display demo data, placeholders, and disabled states. The frontend must not calculate real balances as the source of truth.

## Backend Ownership

- Payment provider integration is a backend responsibility.
- Payment status is a backend responsibility.
- Payout status is a backend responsibility.
- Balance calculation is a backend responsibility.
- Refund and cancellation state is a backend responsibility.
- Private auth and payment secrets must not be stored in frontend public environment variables.

## Payment Statuses

- `pending`
- `processing`
- `paid`
- `failed`
- `refunded`
- `cancelled`

## Payout Statuses

- `not_available`
- `available`
- `requested`
- `processing`
- `paid`
- `rejected`

## Revenue Model Placeholders

- gross revenue
- platform fee
- creator share
- pending balance
- available balance
- paid out
- refunds

## Frontend Display Rules

- Mark finance views as placeholders until backend integration is scoped.
- Keep payment tables display-only until real contracts exist.
- Never expose backend-only secrets through `NEXT_PUBLIC_*` variables.
- Treat all local demo values as non-authoritative.
