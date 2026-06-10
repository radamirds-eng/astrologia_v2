import type { ActivityEvent, AudienceUser, CreatorMetricSummary, CreatorProfile, DateRangeKey, ReadingModeMetric } from "@/config/types";
import type { AudienceQuery } from "@/features/api/contracts";
import type { DataResult } from "@/features/result";

export type CreatorRepository = {
  getProfile(): Promise<DataResult<CreatorProfile>>;
  getMetricSummary(period?: DateRangeKey): Promise<DataResult<CreatorMetricSummary>>;
  getAudienceUsers(query?: AudienceQuery): Promise<DataResult<AudienceUser[]>>;
  getReadingModeMetrics(period?: DateRangeKey): Promise<DataResult<ReadingModeMetric[]>>;
  getLatestActivity(period?: DateRangeKey): Promise<DataResult<ActivityEvent[]>>;
};
