import type {
  CheckoutCreateRequest,
  CheckoutCreateResponse,
  CheckoutGenerateResponse,
  CheckoutStatusResponse
} from "@astro/api-contracts";
import { isCompletedGeneration } from "@astro/api-contracts";
import { fetchJson } from "./client";
import { createMiniAppApiError } from "./errors";
import { fetchMiniAppReadiness } from "./readinessApi";

export async function createCheckout(payload: CheckoutCreateRequest): Promise<CheckoutCreateResponse> {
  await fetchMiniAppReadiness();
  return fetchJson<CheckoutCreateResponse>("/api/checkout/create", {
    method: "POST",
    body: JSON.stringify(payload)
  });
}

export async function fetchCheckoutStatus(orderId: string): Promise<CheckoutStatusResponse> {
  return fetchJson<CheckoutStatusResponse>(`/api/checkout/${encodeURIComponent(orderId)}/status`);
}

export async function generateCheckoutReport(orderId: string): Promise<CheckoutGenerateResponse> {
  const response = await fetchJson<CheckoutGenerateResponse>(
    `/api/checkout/${encodeURIComponent(orderId)}/generate`,
    { method: "POST" }
  );

  if (!isCompletedGeneration(response)) {
    throw createMiniAppApiError("GENERATION_FAILED");
  }

  return response;
}
