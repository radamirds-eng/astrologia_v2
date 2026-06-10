import { TENANT_PREVIEW_QUERY_PARAM, encodeTenantPreviewConfig, type TenantRuntimeConfig } from "@astro/api-contracts";
import { appEnv } from "@/config/env";

export const REGISTERED_DESIGN_IDS = ["wireframe"] as const;

export function buildMiniAppPreviewUrl(
  config: TenantRuntimeConfig,
  baseUrl = appEnv.audienceAppUrl ?? "http://localhost:3000"
) {
  const normalizedBase = baseUrl.replace(/\/$/, "");
  const encoded = encodeTenantPreviewConfig(config);
  const url = new URL(normalizedBase);
  url.searchParams.set(TENANT_PREVIEW_QUERY_PARAM, encoded);
  return url.toString();
}
