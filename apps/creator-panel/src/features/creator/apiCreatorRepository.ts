import { appEnv } from "@/config/env";
import type { ActivityEvent, DateRangeKey } from "@/config/types";
import { apiGet } from "@/lib/apiClient";
import type { AudienceQuery } from "@/features/api/contracts";
import type { ActivityEvent as ActivityEventModel } from "@/config/types";
import {
  mapAudienceUserDto,
  mapCreatorMetricSummaryDto,
  mapCreatorProfileDto,
  mapReadingModeMetricDto
} from "@/features/api/mappers";
import { fromApiError, type DataResult } from "@/features/result";
import type {
  AudienceUserDto,
  CreatorMetricSummaryDto,
  CreatorProfileDto,
  ReadingModeMetricDto
} from "@/features/api/contracts";
import type { CreatorRepository } from "./creatorRepository";

export const apiCreatorRepository: CreatorRepository = {
  async getProfile() {
    const result = await apiGet<CreatorProfileDto>({ baseUrl: appEnv.apiBaseUrl, path: "/v1/creator/me" });
    return result.ok ? { ok: true, data: mapCreatorProfileDto(result.data) } : fromApiError(result.error);
  },
  async getMetricSummary(period = "7d") {
    const result = await apiGet<CreatorMetricSummaryDto>({
      baseUrl: appEnv.apiBaseUrl,
      path: "/v1/creator/overview",
      query: { period }
    });
    return result.ok ? { ok: true, data: mapCreatorMetricSummaryDto(result.data) } : fromApiError(result.error);
  },
  async getAudienceUsers(query?: AudienceQuery) {
    const result = await apiGet<AudienceUserDto[]>({
      baseUrl: appEnv.apiBaseUrl,
      path: "/v1/creator/audience",
      query: {
        period: query?.period,
        source: query?.source === "all" ? undefined : query?.source,
        status: query?.status === "all" ? undefined : query?.status,
        query: query?.query,
        cursor: query?.cursor,
        limit: query?.limit
      }
    });
    return result.ok ? { ok: true, data: result.data.map(mapAudienceUserDto) } : fromApiError(result.error);
  },
  async getReadingModeMetrics(period = "7d") {
    const result = await apiGet<ReadingModeMetricDto[]>({
      baseUrl: appEnv.apiBaseUrl,
      path: "/v1/creator/readings/modes",
      query: { period }
    });
    return result.ok ? { ok: true, data: result.data.map(mapReadingModeMetricDto) } : fromApiError(result.error);
  },
  async getLatestActivity(period?: DateRangeKey): Promise<DataResult<ActivityEvent[]>> {
    const result = await apiGet<ActivityEventModel[]>({
      baseUrl: appEnv.apiBaseUrl,
      path: "/v1/creator/analytics/events",
      query: { period, limit: 4 }
    });
    return result.ok ? { ok: true, data: result.data } : fromApiError(result.error);
  }
};
