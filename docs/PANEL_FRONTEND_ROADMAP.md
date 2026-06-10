# Creator Panel Frontend Roadmap

Backend integration is intentionally postponed until the main frontend flows are ready.

## Completed

| Package | Scope |
|---------|-------|
| CONFIG-02 | App builder settings, design readiness |
| DESIGN-01 | Mini App design presets |
| PANEL-FE-01 | Information architecture, navigation shell, overview, preview center, mock dashboards |

## Upcoming packages

### PANEL-FE-02 — App Builder UX Hardening

- Split builder into sub-routes or anchored sections
- Russian button copy in `AppBuilderSummary`
- Improved mobile form layout
- Clearer save/preview/reset affordances

### PANEL-FE-03 — Dashboard Overview Mock Enhancements

- Richer overview cards tied to draft state
- Progress visualization for setup checklist
- Links to specific builder sections

### PANEL-FE-04 — Analytics Dashboard Mock

- Date range UI wired to mock filters
- Export placeholder
- Deeper funnel breakdowns

### PANEL-FE-05 — Finance Dashboard Mock

- Payout request flow placeholder
- Balance history charts (static)
- Provider status mock

### PANEL-FE-06 — Orders / Reports Management Mock

- Order detail drawer placeholder
- Generation status timeline mock
- Refund/cancel action placeholders

### PANEL-FE-07 — Pilot Creator Experience Polish

- Russian copy pass across panel
- Mobile nav improvements
- Onboarding hints for first-time creators

### BACKEND-FE-CONTRACTS-01 — Backend Requirements From Finished Frontend

- API contract draft from completed frontend flows
- Persistence model for tenant config
- Auth, analytics, finance, orders integration spec

## Integration principle

Frontend packages deliver complete UX with honest demo/mock labels. Backend packages connect only after flows are stable and contracts are derived from the finished UI.
