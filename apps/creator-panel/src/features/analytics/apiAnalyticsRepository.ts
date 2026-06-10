import { appEnv } from "@/config/env";
import { apiGet } from "@/lib/apiClient";
import type { FunnelStepMetricDto } from "@/features/api/contracts";
import { mapFunnelStepMetricDto } from "@/features/api/mappers";
import { fromApiError } from "@/features/result";
import type { AnalyticsRepository } from "./analyticsRepository";

export const apiAnalyticsRepository: AnalyticsRepository = {
  async getFunnelSteps(period = "7d") {
    const result = await apiGet<FunnelStepMetricDto[]>({
      baseUrl: appEnv.apiBaseUrl,
      path: "/v1/creator/analytics/funnel",
      query: { period }
    });
    return result.ok ? { ok: true, data: result.data.map(mapFunnelStepMetricDto) } : fromApiError(result.error);
  }
};
