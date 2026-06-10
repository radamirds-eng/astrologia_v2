import { funnelSteps } from "@/config/demoData";
import type { DateRangeKey } from "@/config/types";
import { ok } from "@/features/result";
import type { AnalyticsRepository } from "./analyticsRepository";

const rangeScale: Record<DateRangeKey, number> = {
  today: 0.18,
  "7d": 1,
  "30d": 3.7,
  "90d": 9.4
};

export const localAnalyticsRepository: AnalyticsRepository = {
  async getFunnelSteps(period = "7d") {
    return ok(
      funnelSteps.map((step) => ({
        ...step,
        count: Math.max(0, Math.round(step.count * rangeScale[period]))
      }))
    );
  }
};
