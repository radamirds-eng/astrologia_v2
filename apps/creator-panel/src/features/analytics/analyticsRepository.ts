import type { DateRangeKey, FunnelStepMetric } from "@/config/types";
import type { DataResult } from "@/features/result";

export type AnalyticsRepository = {
  getFunnelSteps(period?: DateRangeKey): Promise<DataResult<FunnelStepMetric[]>>;
};
