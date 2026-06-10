"use client";

import type { DateRangeKey } from "@/config/types";
import { getAnalyticsMockSnapshot } from "../../mockAnalyticsData";
import { AnalyticsBackendNote } from "./AnalyticsBackendNote";
import { AnalyticsDateRangeTabs } from "./AnalyticsDateRangeTabs";
import { AnalyticsEventStream } from "./AnalyticsEventStream";
import { AnalyticsExportPlaceholder } from "./AnalyticsExportPlaceholder";
import { AnalyticsFunnel } from "./AnalyticsFunnel";
import { AnalyticsInsights } from "./AnalyticsInsights";
import { AnalyticsKpiGrid } from "./AnalyticsKpiGrid";
import { AnalyticsProductPerformance } from "./AnalyticsProductPerformance";
import { AnalyticsTrafficSources } from "./AnalyticsTrafficSources";

type AnalyticsDashboardProps = {
  period: DateRangeKey;
};

export function AnalyticsDashboard({ period }: AnalyticsDashboardProps) {
  const snapshot = getAnalyticsMockSnapshot(period);

  return (
    <div className="space-y-6">
      <AnalyticsDateRangeTabs period={period} periodLabel={snapshot.periodLabel} />
      <AnalyticsKpiGrid kpis={snapshot.kpis} />
      <AnalyticsFunnel funnel={snapshot.funnel} />
      <AnalyticsProductPerformance products={snapshot.products} />
      <AnalyticsTrafficSources traffic={snapshot.traffic} />
      <AnalyticsEventStream events={snapshot.events} />
      <AnalyticsInsights insights={snapshot.insights} />
      <AnalyticsExportPlaceholder />
      <AnalyticsBackendNote />
    </div>
  );
}
