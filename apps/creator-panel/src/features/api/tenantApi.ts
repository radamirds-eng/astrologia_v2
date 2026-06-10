import type {
  CreatorTenantResponse,
  PublishTenantResponse,
  TenantDraftResponse,
  TenantRuntimeConfig,
  UpdateTenantDraftRequest
} from "@astro/api-contracts";
import { fetchJson } from "./client";

export async function fetchCreatorTenant(): Promise<CreatorTenantResponse> {
  return fetchJson<CreatorTenantResponse>("/api/creator/tenant");
}

export async function fetchTenantDraft(): Promise<TenantDraftResponse> {
  return fetchJson<TenantDraftResponse>("/api/creator/tenant/draft");
}

export async function saveTenantDraft(config: TenantRuntimeConfig): Promise<TenantDraftResponse> {
  const payload: UpdateTenantDraftRequest = { config };
  return fetchJson<TenantDraftResponse>("/api/creator/tenant/draft", {
    method: "PUT",
    body: JSON.stringify(payload)
  });
}

export async function publishTenant(): Promise<PublishTenantResponse> {
  return fetchJson<PublishTenantResponse>("/api/creator/tenant/publish", {
    method: "POST"
  });
}
