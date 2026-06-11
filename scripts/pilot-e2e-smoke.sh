#!/usr/bin/env bash
set -euo pipefail

BASE_URL="${1:-http://localhost:8000}"
TENANT_SLUG="${TENANT_SLUG:-demo-astrologer}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "${SCRIPT_DIR}/.." && pwd)"
GENERATE_PAYLOAD="${REPO_ROOT}/docs/examples/generate-low-ticket-request.json"

pass() {
  echo "PASS: $1"
}

fail() {
  echo "FAIL: $1" >&2
  exit 1
}

curl_json() {
  local method="$1"
  local path="$2"
  local data="${3:-}"

  if [[ -n "$data" ]]; then
    curl -fsS -X "$method" \
      -H "Content-Type: application/json" \
      -d "$data" \
      "${BASE_URL}${path}"
  else
    curl -fsS -X "$method" "${BASE_URL}${path}"
  fi
}

echo "PILOT-E2E-01 backend smoke against ${BASE_URL}"
echo

# 1. Health
health="$(curl_json GET /health)"
if [[ -z "$health" ]]; then
  fail "/health returned empty body"
fi
pass "/health"

# 2. Tenant draft (seed/load)
draft="$(curl_json GET /api/creator/tenant/draft)"
if [[ "$draft" != *"\"config\""* ]]; then
  fail "/api/creator/tenant/draft missing config"
fi
pass "/api/creator/tenant/draft"

# 3. Publish tenant
publish="$(curl_json POST /api/creator/tenant/publish)"
if [[ "$publish" != *"\"publishedAt\""* && "$publish" != *"\"published_at\""* ]]; then
  fail "/api/creator/tenant/publish missing publishedAt"
fi
pass "/api/creator/tenant/publish"

# 4. Public runtime
runtime="$(curl_json GET "/api/public/tenants/${TENANT_SLUG}/runtime")"
if [[ "$runtime" != *"\"config\""* ]]; then
  fail "/api/public/tenants/${TENANT_SLUG}/runtime missing config"
fi
pass "/api/public/tenants/${TENANT_SLUG}/runtime"

# 5. Mini App readiness
readiness="$(curl_json GET /api/miniapp/readiness)"
if [[ "$readiness" != *"ready"* && "$readiness" != *"\"status\""* ]]; then
  fail "/api/miniapp/readiness unexpected response"
fi
pass "/api/miniapp/readiness"

# 6. Generation (optional payload file)
if [[ -f "$GENERATE_PAYLOAD" ]]; then
  generate="$(curl_json POST /api/generate "$(cat "$GENERATE_PAYLOAD")")"
  if [[ "$generate" != *"\"generation_id\""* && "$generate" != *"\"generationId\""* ]]; then
    fail "/api/generate missing generation id"
  fi
  pass "/api/generate"

  generations="$(curl_json GET "/api/generations?limit=5")"
  if [[ "$generations" != *"\"items\""* && "$generations" != *"\"generations\""* ]]; then
    fail "/api/generations unexpected list response"
  fi
  pass "/api/generations?limit=5"
else
  echo "SKIP: ${GENERATE_PAYLOAD} not found; generation checks skipped"
fi

# 7. Analytics ingest + summary
analytics_payload='{"events":[{"eventName":"app_open","tenantId":"demo-tenant","anonymousSessionId":"anon_smoke","occurredAt":"'"$(date -u +"%Y-%m-%dT%H:%M:%SZ")"'","source":"miniapp"}]}'
analytics_ingest="$(curl_json POST /api/analytics/events "$analytics_payload")"
if [[ "$analytics_ingest" != *"\"accepted\""* ]]; then
  fail "/api/analytics/events missing accepted count"
fi
pass "/api/analytics/events"

analytics_summary="$(curl_json GET "/api/creator/analytics/summary?period=7d")"
if [[ "$analytics_summary" != *"\"miniAppOpens\""* && "$analytics_summary" != *"\"mini_app_opens\""* ]]; then
  fail "/api/creator/analytics/summary missing miniAppOpens"
fi
pass "/api/creator/analytics/summary?period=7d"

# 8. Orders list after generation
if [[ -f "$GENERATE_PAYLOAD" ]]; then
  orders_list="$(curl_json GET "/api/creator/orders?limit=5")"
  if [[ "$orders_list" != *"\"items\""* ]]; then
    fail "/api/creator/orders missing items"
  fi
  if [[ "$orders_list" != *"\"productType\""* && "$orders_list" != *"\"product_type\""* ]]; then
    fail "/api/creator/orders missing productType"
  fi
  if [[ "$orders_list" != *"\"paymentStatus\""* && "$orders_list" != *"\"payment_status\""* ]]; then
    fail "/api/creator/orders missing paymentStatus"
  fi
  pass "/api/creator/orders?limit=5"
else
  echo "SKIP: orders checks require generation payload"
fi

echo
echo "All backend smoke checks passed."
