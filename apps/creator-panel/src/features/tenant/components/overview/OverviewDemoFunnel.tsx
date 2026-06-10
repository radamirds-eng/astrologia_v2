import { MetricCard } from "@/components/MetricCard";
import { SectionCard } from "@/components/SectionCard";
import { analyticsFunnelSteps, overviewDemoMetrics } from "../../mockPanelData";

export function OverviewDemoFunnel() {
  const maxCount = analyticsFunnelSteps[0]?.count ?? 1;

  return (
    <div className="space-y-6">
      <SectionCard title="Демо-метрики" description="Статические данные для демонстрации. Реальная аналитика будет подключена позже.">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {overviewDemoMetrics.map((metric) => (
            <MetricCard key={metric.label} label={metric.label} value={metric.value} helper={metric.helper} />
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Демо-воронка" description="Это демонстрационные данные. Реальная аналитика будет подключена позже.">
        <ul className="space-y-3">
          {analyticsFunnelSteps.map((step) => {
            const widthPercent = Math.max(8, Math.round((step.count / maxCount) * 100));

            return (
              <li key={step.step} className="space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                  <span className="font-medium text-ink">{step.label}</span>
                  <span className="text-slate-500">
                    {step.count.toLocaleString("ru-RU")} · {step.totalConversionRate}%
                  </span>
                </div>
                <div className="h-2 overflow-hidden rounded-full bg-panel">
                  <div className="h-full rounded-full bg-slate-400" style={{ width: `${widthPercent}%` }} />
                </div>
              </li>
            );
          })}
        </ul>
      </SectionCard>
    </div>
  );
}
