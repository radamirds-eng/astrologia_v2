import { TENANT_PREVIEW_QUERY_PARAM, encodeTenantPreviewConfig, type TenantRuntimeConfig } from "@astro/api-contracts";
import { appEnv } from "@/config/env";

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

export function buildMiniAppPreviewUrlForPath(
  config: TenantRuntimeConfig,
  path: string,
  baseUrl = appEnv.audienceAppUrl ?? "http://localhost:3000"
) {
  const normalizedBase = baseUrl.replace(/\/$/, "");
  const encoded = encodeTenantPreviewConfig(config);
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const url = new URL(`${normalizedBase}${normalizedPath}`);
  url.searchParams.set(TENANT_PREVIEW_QUERY_PARAM, encoded);
  return url.toString();
}
