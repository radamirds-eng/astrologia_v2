import type { TenantRuntimeConfig } from "@astro/api-contracts";
import { isCreatorApiDataSource } from "@/features/api/config";
import { createCreatorTenantApiError, isCreatorTenantApiError } from "@/features/api/errors";
import { fetchCreatorTenant, fetchTenantDraft, publishTenant, saveTenantDraft } from "@/features/api/tenantApi";
import { loadTenantConfigDraft, saveTenantConfigDraft } from "./tenantStorage";

export type TenantDraftLoadResult = {
  config: TenantRuntimeConfig;
  publishedAt: string | null;
};

export function usesCreatorApiTenantSource(): boolean {
  return isCreatorApiDataSource();
}

export async function loadTenantDraftForEditor(): Promise<TenantDraftLoadResult> {
  if (!usesCreatorApiTenantSource()) {
    return {
      config: loadTenantConfigDraft(),
      publishedAt: null
    };
  }

  const [draftResponse, tenantResponse] = await Promise.all([fetchTenantDraft(), fetchCreatorTenant()]);
  return {
    config: draftResponse.config,
    publishedAt: tenantResponse.tenant.publishedAt
  };
}

export async function saveTenantDraftForEditor(config: TenantRuntimeConfig): Promise<TenantRuntimeConfig> {
  if (!usesCreatorApiTenantSource()) {
    saveTenantConfigDraft(config);
    return config;
  }

  try {
    const response = await saveTenantDraft(config);
    return response.config;
  } catch (error) {
    console.error("Failed to save tenant draft", error);
    if (isCreatorTenantApiError(error)) {
      throw error;
    }
    throw createCreatorTenantApiError("SAVE_FAILED");
  }
}

export async function publishTenantDraft(): Promise<{ config: TenantRuntimeConfig; publishedAt: string }> {
  if (!usesCreatorApiTenantSource()) {
    throw createCreatorTenantApiError(
      "PUBLISH_FAILED",
      undefined,
      "Публикация доступна только в API-режиме."
    );
  }

  try {
    const response = await publishTenant();
    return {
      config: response.config,
      publishedAt: response.publishedAt
    };
  } catch (error) {
    console.error("Failed to publish tenant draft", error);
    if (isCreatorTenantApiError(error)) {
      throw error;
    }
    throw createCreatorTenantApiError("PUBLISH_FAILED");
  }
}

export async function loadTenantDraftForPreview(): Promise<TenantRuntimeConfig> {
  if (!usesCreatorApiTenantSource()) {
    return loadTenantConfigDraft();
  }

  try {
    const response = await fetchTenantDraft();
    return response.config;
  } catch (error) {
    console.error("Failed to load tenant draft for preview", error);
    throw createCreatorTenantApiError("LOAD_FAILED");
  }
}
