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

# 9. Payment + finance summary
if [[ -f "$GENERATE_PAYLOAD" ]]; then
  if [[ "${ROBOKASSA_ENABLED:-false}" == "true" ]]; then
    if [[ -z "${ROBOKASSA_PASSWORD2:-}" ]]; then
      fail "ROBOKASSA_ENABLED=true requires ROBOKASSA_PASSWORD2 for simulated ResultURL"
    fi

    echo
    echo "=== PILOT-PAID-01 Robokassa checkout smoke ==="

    finance_before="$(curl_json GET /api/creator/finance/summary)"
    gross_before="$(
      python3 - <<'PY' "$finance_before"
import json, sys
data = json.loads(sys.argv[1])
print(data.get("grossRevenue", data.get("gross_revenue", 0)))
PY
    )"

    checkout_create="$(curl_json POST /api/checkout/create "$(cat "$GENERATE_PAYLOAD")")"
    checkout_order_id="$(
      python3 - <<'PY' "$checkout_create"
import json, sys
print(json.loads(sys.argv[1])["orderId"])
PY
    )"
    checkout_payment_id="$(
      python3 - <<'PY' "$checkout_create"
import json, sys
print(json.loads(sys.argv[1])["paymentId"])
PY
    )"
    checkout_payment_url="$(
      python3 - <<'PY' "$checkout_create"
import json, sys
print(json.loads(sys.argv[1])["paymentUrl"])
PY
    )"

    echo "checkout orderId=${checkout_order_id}"
    echo "checkout paymentId=${checkout_payment_id}"
    echo "checkout paymentUrl=${checkout_payment_url}"

    if [[ "$checkout_payment_url" != *"auth.robokassa.ru"* && "$checkout_payment_url" != *"MerchantLogin="* ]]; then
      fail "/api/checkout/create missing Robokassa paymentUrl"
    fi
    for param in MerchantLogin OutSum InvId SignatureValue; do
      if [[ "$checkout_payment_url" != *"${param}="* ]]; then
        fail "paymentUrl missing required param ${param}"
      fi
    done
    pass "/api/checkout/create"

    checkout_status_pending="$(curl_json GET "/api/checkout/${checkout_order_id}/status")"
    echo "checkout status (pending)=${checkout_status_pending}"
    if [[ "$checkout_status_pending" != *"\"canGenerate\":false"* && "$checkout_status_pending" != *"\"canGenerate\": false"* ]]; then
      fail "/api/checkout/status should have canGenerate=false while pending"
    fi
    pass "/api/checkout/${checkout_order_id}/status (pending)"

    robokassa_smoke="$(
      SMOKE_BASE_URL="$BASE_URL" DEFAULT_TENANT_ID="${DEFAULT_TENANT_ID:-demo-tenant}" ROBOKASSA_PASSWORD2="${ROBOKASSA_PASSWORD2}" python3 - <<'PY' "$checkout_create"
import hashlib
import json
import os
import sys
import urllib.parse
import urllib.request

checkout = json.loads(sys.argv[1])
base_url = os.environ.get("SMOKE_BASE_URL", "http://localhost:8000")
password2 = os.environ.get("ROBOKASSA_PASSWORD2", "")
tenant_id = os.environ.get("DEFAULT_TENANT_ID", "demo-tenant")

order_id = checkout["orderId"]
payment_id = checkout["paymentId"]
amount = 2490
out_sum = f"{amount:.2f}"
shp = {
    "Shp_orderId": order_id,
    "Shp_paymentId": payment_id,
    "Shp_tenantId": tenant_id,
}
create_req = urllib.request.Request(
    f"{base_url}/api/payments/robokassa/create",
    data=json.dumps({"orderId": order_id}).encode("utf-8"),
    method="POST",
    headers={"Content-Type": "application/json"},
)
with urllib.request.urlopen(create_req) as response:
    payment = json.loads(response.read().decode("utf-8"))
inv_id = int(payment["invId"])
parts = [out_sum, str(inv_id), password2]
parts.extend(f"{key}={value}" for key, value in sorted(shp.items()))
signature = hashlib.md5(":".join(parts).encode("utf-8")).hexdigest().upper()
payload = urllib.parse.urlencode(
    {
        "OutSum": out_sum,
        "InvId": str(inv_id),
        "SignatureValue": signature,
        **shp,
    }
).encode("utf-8")
request = urllib.request.Request(
    f"{base_url}/api/payments/robokassa/result",
    data=payload,
    method="POST",
    headers={"Content-Type": "application/x-www-form-urlencoded"},
)
with urllib.request.urlopen(request) as response:
    body = response.read().decode("utf-8")
print(json.dumps({"invId": inv_id, "resultBody": body, "ok": body == f"OK{inv_id}"}))
PY
    )"

    robokassa_inv_id="$(
      python3 - <<'PY' "$robokassa_smoke"
import json, sys
print(json.loads(sys.argv[1])["invId"])
PY
    )"
    robokassa_result_body="$(
      python3 - <<'PY' "$robokassa_smoke"
import json, sys
print(json.loads(sys.argv[1])["resultBody"])
PY
    )"
    robokassa_result_ok="$(
      python3 - <<'PY' "$robokassa_smoke"
import json, sys
print("yes" if json.loads(sys.argv[1])["ok"] else "no")
PY
    )"

    echo "robokassa invId=${robokassa_inv_id}"
    echo "robokassa resultBody=${robokassa_result_body}"

    if [[ "$robokassa_result_ok" != "yes" ]]; then
      fail "/api/payments/robokassa/result simulated callback failed (expected OK${robokassa_inv_id})"
    fi
    pass "/api/payments/robokassa/result"

    checkout_status_paid="$(curl_json GET "/api/checkout/${checkout_order_id}/status")"
    echo "checkout status (paid)=${checkout_status_paid}"
    if [[ "$checkout_status_paid" != *"\"canGenerate\":true"* && "$checkout_status_paid" != *"\"canGenerate\": true"* ]]; then
      fail "/api/checkout/status should have canGenerate=true after payment"
    fi
    pass "/api/checkout/${checkout_order_id}/status (paid)"

    checkout_generate="$(curl_json POST "/api/checkout/${checkout_order_id}/generate")"
    checkout_generation_id="$(
      python3 - <<'PY' "$checkout_generate"
import json, sys
data = json.loads(sys.argv[1])
print(data.get("generation_id") or data.get("generationId") or "")
PY
    )"
    echo "checkout generationId=${checkout_generation_id}"
    if [[ -z "$checkout_generation_id" ]]; then
      fail "/api/checkout/generate missing generation id"
    fi
    pass "/api/checkout/${checkout_order_id}/generate"

    checkout_order_check="$(
      SMOKE_BASE_URL="$BASE_URL" python3 - <<'PY' "$checkout_order_id" "$checkout_generation_id"
import json
import os
import sys
import urllib.request

order_id, generation_id = sys.argv[1], sys.argv[2]
base_url = os.environ.get("SMOKE_BASE_URL", "http://localhost:8000")
orders = json.loads(urllib.request.urlopen(f"{base_url}/api/creator/orders?limit=50").read().decode("utf-8"))
items = orders.get("items", [])
matching = [item for item in items if item.get("id") == order_id]
if len(matching) != 1:
    print("duplicate")
    raise SystemExit(0)
order = matching[0]
if order.get("generationStatus") != "completed":
    print("not_completed")
    raise SystemExit(0)
if order.get("report", {}).get("generationId") != generation_id:
    print("report_mismatch")
    raise SystemExit(0)
if order.get("paymentStatus") != "paid":
    print("not_paid")
    raise SystemExit(0)
print("yes")
PY
    )"
    if [[ "$checkout_order_check" == "duplicate" ]]; then
      fail "checkout flow created duplicate orders"
    fi
    if [[ "$checkout_order_check" != "yes" ]]; then
      fail "checkout order state invalid after generate (${checkout_order_check})"
    fi
    pass "checkout order linked + no duplicate"

    creator_order_ok="$(
      SMOKE_BASE_URL="$BASE_URL" python3 - <<'PY' "$checkout_order_id"
import json, os, sys, urllib.request
order_id = sys.argv[1]
base_url = os.environ.get("SMOKE_BASE_URL", "http://localhost:8000")
detail = json.loads(urllib.request.urlopen(f"{base_url}/api/creator/orders/{order_id}").read().decode("utf-8"))
print("yes" if detail.get("order", {}).get("paymentStatus") == "paid" else "no")
PY
    )"
    if [[ "$creator_order_ok" != "yes" ]]; then
      fail "/api/creator/orders/{orderId} does not show paid status"
    fi
    pass "/api/creator/orders/${checkout_order_id} (paid)"

    finance_summary="$(curl_json GET /api/creator/finance/summary)"
    echo "finance summary=${finance_summary}"
    gross_after="$(
      python3 - <<'PY' "$finance_summary"
import json, sys
data = json.loads(sys.argv[1])
print(data.get("grossRevenue", data.get("gross_revenue", 0)))
PY
    )"
    finance_increased="$(
      python3 - <<'PY' "$gross_before" "$gross_after"
import sys
before = float(sys.argv[1])
after = float(sys.argv[2])
print("yes" if after > before else "no")
PY
    )"
    if [[ "$finance_increased" != "yes" ]]; then
      fail "/api/creator/finance/summary grossRevenue did not increase after checkout payment"
    fi
    pass "/api/creator/finance/summary (increased)"

    finance_tx_ok="$(
      SMOKE_BASE_URL="$BASE_URL" python3 - <<'PY'
import json, os, urllib.request
base_url = os.environ.get("SMOKE_BASE_URL", "http://localhost:8000")
data = json.loads(urllib.request.urlopen(f"{base_url}/api/creator/finance/transactions?limit=20").read().decode("utf-8"))
print("yes" if len(data.get("items", [])) > 0 else "no")
PY
    )"
    if [[ "$finance_tx_ok" != "yes" ]]; then
      fail "/api/creator/finance/transactions has no ledger entries"
    fi
    pass "/api/creator/finance/transactions"
  else
    orders_for_payment="$(curl_json GET "/api/creator/orders?limit=50")"
    pending_order_id="$(
      python3 - <<'PY' "$orders_for_payment"
import json, sys
data = json.loads(sys.argv[1])
for item in data.get("items", []):
    if item.get("paymentStatus") == "pending_payment":
        print(item["id"])
        break
PY
    )"

    if [[ -z "$pending_order_id" ]]; then
      generate_for_payment="$(curl_json POST /api/generate "$(cat "$GENERATE_PAYLOAD")")"
      if [[ "$generate_for_payment" != *"\"generation_id\""* && "$generate_for_payment" != *"\"generationId\""* ]]; then
        fail "/api/generate for payment flow missing generation id"
      fi
      orders_for_payment="$(curl_json GET "/api/creator/orders?limit=50")"
      pending_order_id="$(
        python3 - <<'PY' "$orders_for_payment"
import json, sys
data = json.loads(sys.argv[1])
for item in data.get("items", []):
    if item.get("paymentStatus") == "pending_payment":
        print(item["id"])
        break
PY
      )"
    fi

    if [[ -z "$pending_order_id" ]]; then
      fail "No pending_payment order found for manual payment smoke"
    fi

    payment_create="$(curl_json POST /api/payments/manual/create "{\"orderId\":\"${pending_order_id}\"}")"
    if [[ "$payment_create" != *"\"payment\""* ]]; then
      fail "/api/payments/manual/create missing payment"
    fi

    payment_id="$(
      python3 - <<'PY' "$payment_create"
import json, sys
print(json.loads(sys.argv[1])["payment"]["id"])
PY
    )"

    payment_complete="$(curl_json POST /api/payments/manual/complete "{\"paymentId\":\"${payment_id}\"}")"
    if [[ "$payment_complete" != *"\"paid\""* && "$payment_complete" != *"\"status\""* ]]; then
      fail "/api/payments/manual/complete unexpected response"
    fi
    pass "/api/payments/manual/create + /complete"

    finance_summary="$(curl_json GET /api/creator/finance/summary)"
    if [[ "$finance_summary" != *"\"grossRevenue\""* && "$finance_summary" != *"\"gross_revenue\""* ]]; then
      fail "/api/creator/finance/summary missing grossRevenue"
    fi

    finance_ok="$(
      python3 - <<'PY' "$finance_summary"
import json, sys
data = json.loads(sys.argv[1])
gross = data.get("grossRevenue", data.get("gross_revenue", 0))
share = data.get("creatorShare", data.get("creator_share", 0))
print("yes" if gross > 0 or share > 0 else "no")
PY
    )"
    if [[ "$finance_ok" != "yes" ]]; then
      fail "/api/creator/finance/summary has zero revenue after manual payment"
    fi
    pass "/api/creator/finance/summary"
  fi
else
  echo "SKIP: finance checks require generation payload"
fi

echo
echo "All backend smoke checks passed."
