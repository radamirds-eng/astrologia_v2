import { SectionCard } from "@/components/SectionCard";
import type { AnalyticsInsight } from "../../mockAnalyticsData";

type AnalyticsInsightsProps = {
  insights: AnalyticsInsight[];
};

export function AnalyticsInsights({ insights }: AnalyticsInsightsProps) {
  return (
    <SectionCard title="Выводы и рекомендации" description="Демо-инсайты для пилота. Не основаны на реальных событиях.">
      <ul className="space-y-2">
        {insights.map((insight) => (
          <li key={insight.id} className="rounded-md bg-panel px-3 py-2 text-sm text-slate-700">
            {insight.text}
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
