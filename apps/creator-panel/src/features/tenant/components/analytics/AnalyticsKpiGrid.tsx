import { MetricCard } from "@/components/MetricCard";
import type { AnalyticsKpi } from "../../mockAnalyticsData";

type AnalyticsKpiGridProps = {
  kpis: AnalyticsKpi[];
};

export function AnalyticsKpiGrid({ kpis }: AnalyticsKpiGridProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {kpis.map((kpi) => (
        <MetricCard key={kpi.label} label={kpi.label} value={kpi.value} helper={kpi.helper} />
      ))}
    </div>
  );
}
