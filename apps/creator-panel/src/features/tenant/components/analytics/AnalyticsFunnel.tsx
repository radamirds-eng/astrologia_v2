import { SectionCard } from "@/components/SectionCard";
import type { AnalyticsFunnelStep } from "../../mockAnalyticsData";

type AnalyticsFunnelProps = {
  funnel: AnalyticsFunnelStep[];
};

export function AnalyticsFunnel({ funnel }: AnalyticsFunnelProps) {
  const maxCount = funnel[0]?.count ?? 1;

  return (
    <SectionCard
      title="Воронка конверсии"
      description="Демо-воронка Mini App. Реальные события будут подключены позже."
    >
      <ul className="space-y-4">
        {funnel.map((step) => {
          const widthPercent = Math.max(8, Math.round((step.count / maxCount) * 100));

          return (
            <li key={step.step} className="space-y-2 rounded-md border border-line bg-panel px-3 py-3">
              <div className="flex flex-wrap items-start justify-between gap-2 text-sm">
                <span className="font-medium text-ink">{step.label}</span>
                <span className="text-slate-500">
                  {step.count.toLocaleString("ru-RU")} · от предыдущего{" "}
                  {step.previousStepConversionRate.toLocaleString("ru-RU", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })}
                  % · от первого{" "}
                  {step.totalConversionRate.toLocaleString("ru-RU", {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })}
                  %
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-white">
                <div className="h-full rounded-full bg-slate-500" style={{ width: `${widthPercent}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
}
