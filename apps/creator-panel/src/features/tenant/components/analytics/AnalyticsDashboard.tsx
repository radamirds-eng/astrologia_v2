"use client";

import type { DateRangeKey } from "@/config/types";
import { useEffect, useState } from "react";
import { loadAnalyticsSnapshot } from "@/features/analytics/analyticsSnapshotService";
import type { AnalyticsMockSnapshot } from "../../mockAnalyticsData";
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
  const [snapshot, setSnapshot] = useState<AnalyticsMockSnapshot | null>(null);
  const [dataSource, setDataSource] = useState<"demo" | "api" | "api-fallback">("demo");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    setIsLoading(true);
    setErrorMessage(null);

    void loadAnalyticsSnapshot(period)
      .then((result) => {
        if (cancelled) {
          return;
        }

        setSnapshot(result.snapshot);
        setDataSource(result.source);
        setErrorMessage(result.errorMessage ?? null);
      })
      .finally(() => {
        if (!cancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [period]);

  if (isLoading || !snapshot) {
    return (
      <div className="space-y-6">
        <AnalyticsDateRangeTabs period={period} periodLabel="Загрузка…" />
        <p className="text-sm text-muted-foreground">Загружаем аналитику…</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <AnalyticsDateRangeTabs period={period} periodLabel={snapshot.periodLabel} />
      {errorMessage ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900">
          {errorMessage}
        </div>
      ) : null}
      <AnalyticsKpiGrid kpis={snapshot.kpis} />
      <AnalyticsFunnel funnel={snapshot.funnel} />
      <AnalyticsProductPerformance products={snapshot.products} />
      <AnalyticsTrafficSources traffic={snapshot.traffic} />
      <AnalyticsEventStream events={snapshot.events} />
      <AnalyticsInsights insights={snapshot.insights} />
      <AnalyticsExportPlaceholder />
      <AnalyticsBackendNote dataSource={dataSource} />
    </div>
  );
}
