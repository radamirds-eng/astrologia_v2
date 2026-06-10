import { appEnv } from "@/config/env";
import type { CreatorSession } from "@/config/types";
import type { CreatorSessionResponse } from "@astro/api-contracts";
import { fail, fromApiError, ok, type DataResult } from "@/features/result";
import { apiGet } from "@/lib/apiClient";
import type { AuthRepository } from "./authRepository";
import { mapCreatorSessionResponse } from "./mapCreatorSession";

const backendNotConnectedSession = (): CreatorSession => ({
  status: "backend_not_connected",
  role: "viewer",
  permissions: [],
  source: "backend"
});

export const apiAuthRepository: AuthRepository = {
  async getCurrentSession() {
    if (!appEnv.apiBaseUrl) {
      return ok(backendNotConnectedSession());
    }

    const result = await apiGet<CreatorSessionResponse>({
      baseUrl: appEnv.apiBaseUrl,
      path: "/api/creator/session"
    });

    if (!result.ok) {
      if (result.error.type === "configuration_error") {
        return ok(backendNotConnectedSession());
      }

      if (result.error.status === 401) {
        return ok({
          status: "unauthenticated",
          role: "viewer",
          permissions: [],
          source: "backend"
        });
      }

      if (result.error.status === 403) {
        return ok({
          status: "expired",
          role: "viewer",
          permissions: [],
          source: "backend"
        });
      }

      return fromApiError(result.error);
    }

    return ok(mapCreatorSessionResponse(result.data));
  },
  async getRequiredSession() {
    const sessionResult = await this.getCurrentSession();
    if (!sessionResult.ok) {
      return sessionResult;
    }

    if (sessionResult.data.status === "demo" || sessionResult.data.status === "authenticated") {
      return sessionResult;
    }

    return fail({
      type: "configuration_error",
      message: `Session is ${sessionResult.data.status}. Backend auth is required.`
    });
  },
  async logout(): Promise<DataResult<void>> {
    return ok(undefined);
  }
};
