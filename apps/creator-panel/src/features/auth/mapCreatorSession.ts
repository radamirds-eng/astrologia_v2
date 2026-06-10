import type { CreatorSessionResponse } from "@astro/api-contracts";
import type { CreatorSession } from "@/config/types";

export function mapCreatorSessionResponse(response: CreatorSessionResponse): CreatorSession {
  return {
    status: "authenticated",
    creatorId: response.user.id,
    displayName: response.user.displayName,
    email: response.user.email,
    role: response.user.role,
    permissions: response.permissions,
    source: "backend"
  };
}
