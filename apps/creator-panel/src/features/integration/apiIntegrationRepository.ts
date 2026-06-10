import { appEnv } from "@/config/env";
import { apiGet } from "@/lib/apiClient";
import type { IntegrationStatusDto } from "@/features/api/contracts";
import { mapIntegrationStatusDto } from "@/features/api/mappers";
import { fromApiError } from "@/features/result";
import type { IntegrationRepository } from "./integrationRepository";

export const apiIntegrationRepository: IntegrationRepository = {
  async getIntegrationStatus() {
    const result = await apiGet<IntegrationStatusDto>({
      baseUrl: appEnv.apiBaseUrl,
      path: "/v1/creator/integration"
    });
    return result.ok ? { ok: true, data: mapIntegrationStatusDto(result.data) } : fromApiError(result.error);
  }
};
