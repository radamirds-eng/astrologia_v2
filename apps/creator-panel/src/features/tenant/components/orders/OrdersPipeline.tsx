import { SectionCard } from "@/components/SectionCard";
import type { OrdersPipelineStage } from "../../mockOrdersData";

type OrdersPipelineProps = {
  stages: OrdersPipelineStage[];
};

export function OrdersPipeline({ stages }: OrdersPipelineProps) {
  const maxCount = Math.max(...stages.map((stage) => stage.count), 1);

  return (
    <SectionCard
      title="Воронка заказов"
      description="Демо-пайплайн от создания заказа до доставки отчёта."
    >
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {stages.map((stage) => {
          const widthPercent = Math.max(8, Math.round((stage.count / maxCount) * 100));

          return (
            <div key={stage.id} className="rounded-md border border-line bg-panel p-4">
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-ink">{stage.label}</p>
                <p className="text-lg font-semibold text-ink">{stage.count.toLocaleString("ru-RU")}</p>
              </div>
              <p className="mt-2 text-xs text-slate-500">{stage.explanation}</p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white">
                <div className="h-full rounded-full bg-slate-500" style={{ width: `${widthPercent}%` }} />
              </div>
            </div>
          );
        })}
      </div>
    </SectionCard>
  );
}
