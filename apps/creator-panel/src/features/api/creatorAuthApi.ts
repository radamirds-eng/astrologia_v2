import type { CreatorPermissionsResponse, CreatorSessionResponse } from "@astro/api-contracts";
import { fetchJson } from "./client";

export async function fetchCreatorSession(): Promise<CreatorSessionResponse> {
  return fetchJson<CreatorSessionResponse>("/api/creator/session");
}

export async function fetchCreatorPermissions(): Promise<CreatorPermissionsResponse> {
  return fetchJson<CreatorPermissionsResponse>("/api/creator/permissions");
}
