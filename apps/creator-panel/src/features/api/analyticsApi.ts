import type {
  CreatorAnalyticsPeriod,
  CreatorAnalyticsProductsResponse,
  CreatorAnalyticsSummaryResponse,
  CreatorAnalyticsTimeseriesResponse
} from "@astro/api-contracts";
import { fetchJson } from "./client";

export async function fetchAnalyticsSummary(
  period: CreatorAnalyticsPeriod
): Promise<CreatorAnalyticsSummaryResponse> {
  return fetchJson<CreatorAnalyticsSummaryResponse>(`/api/creator/analytics/summary?period=${period}`);
}

export async function fetchAnalyticsTimeseries(
  period: CreatorAnalyticsPeriod
): Promise<CreatorAnalyticsTimeseriesResponse> {
  return fetchJson<CreatorAnalyticsTimeseriesResponse>(
    `/api/creator/analytics/timeseries?period=${period}`
  );
}

export async function fetchAnalyticsProducts(
  period: CreatorAnalyticsPeriod
): Promise<CreatorAnalyticsProductsResponse> {
  return fetchJson<CreatorAnalyticsProductsResponse>(`/api/creator/analytics/products?period=${period}`);
}
