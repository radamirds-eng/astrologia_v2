import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import type { OverviewReadiness } from "../../overviewReadiness";

type OverviewReadinessSummaryProps = {
  readiness: OverviewReadiness;
  updatedAtLabel: string;
};

export function OverviewReadinessSummary({ readiness, updatedAtLabel }: OverviewReadinessSummaryProps) {
  const progressPercent =
    readiness.totalCount > 0 ? Math.round((readiness.doneCount / readiness.totalCount) * 100) : 0;

  return (
    <SectionCard
      title="Готовность приложения"
      description="Оценка на основе локального черновика и рекомендаций конструктора. Сохранение не блокируется."
    >
      <div className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-2xl font-semibold text-ink">
              {readiness.doneCount} из {readiness.totalCount} пунктов готово
            </p>
            <p className="mt-1 text-sm text-slate-500">Черновик обновлён: {updatedAtLabel}</p>
          </div>
          <p className="text-sm font-medium text-slate-600">{progressPercent}%</p>
        </div>

        <div className="h-2 overflow-hidden rounded-full bg-panel">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex flex-wrap gap-2">
          <StatusBadge label="Локальный черновик" tone="warning" />
          <StatusBadge label="Backend не подключён" tone="warning" />
          {readiness.recommendedCount > 0 ? (
            <StatusBadge label={`Рекомендуется заполнить: ${readiness.recommendedCount}`} tone="warning" />
          ) : (
            <StatusBadge label="Готово" tone="good" />
          )}
          {readiness.backendLaterCount > 0 ? (
            <StatusBadge label={`Backend позже: ${readiness.backendLaterCount}`} tone="muted" />
          ) : null}
        </div>
      </div>
    </SectionCard>
  );
}
