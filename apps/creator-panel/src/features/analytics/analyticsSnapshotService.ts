import type { DateRangeKey } from "@/config/types";
import { isApiDataSource } from "@/config/env";
import { getAnalyticsMockSnapshot, type AnalyticsMockSnapshot } from "@/features/tenant/mockAnalyticsData";
import { mapBackendAnalyticsSnapshot } from "./mapBackendAnalyticsSnapshot";

export type AnalyticsSnapshotLoadResult = {
  snapshot: AnalyticsMockSnapshot;
  source: "demo" | "api" | "api-fallback";
  errorMessage?: string;
};

export async function loadAnalyticsSnapshot(period: DateRangeKey): Promise<AnalyticsSnapshotLoadResult> {
  if (!isApiDataSource()) {
    return {
      snapshot: getAnalyticsMockSnapshot(period),
      source: "demo"
    };
  }

  try {
    const snapshot = await mapBackendAnalyticsSnapshot(period);
    return {
      snapshot,
      source: "api"
    };
  } catch (error) {
    console.error("[creator-analytics]", error);
    return {
      snapshot: getAnalyticsMockSnapshot(period),
      source: "api-fallback",
      errorMessage: "Не удалось загрузить аналитику с backend. Показаны демо-данные."
    };
  }
}
