import type { PublicTenantRuntimeResponse } from "@astro/api-contracts";
import { fetchJson } from "./client";

export async function fetchPublicTenantRuntime(tenantSlug: string): Promise<PublicTenantRuntimeResponse> {
  return fetchJson<PublicTenantRuntimeResponse>(
    `/api/public/tenants/${encodeURIComponent(tenantSlug)}/runtime`
  );
}
