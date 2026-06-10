import type { GenerateRequest, GenerateResponse } from "@astro/api-contracts";
import { isCompletedGeneration } from "@astro/api-contracts";
import { fetchJson } from "./client";
import { createMiniAppApiError } from "./errors";
import { fetchMiniAppReadiness } from "./readinessApi";

export async function generateReadingViaApi(payload: GenerateRequest): Promise<GenerateResponse> {
  await fetchMiniAppReadiness();

  const response = await fetchJson<GenerateResponse>("/api/generate", {
    method: "POST",
    body: JSON.stringify(payload)
  });

  if (!isCompletedGeneration(response)) {
    throw createMiniAppApiError("GENERATION_FAILED");
  }

  return response;
}
