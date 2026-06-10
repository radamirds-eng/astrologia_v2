import Link from "next/link";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import type { OverviewTextSummary } from "../../overviewTextSummary";

type OverviewTextsSummaryProps = {
  textSummary: OverviewTextSummary;
};

export function OverviewTextsSummary({ textSummary }: OverviewTextsSummaryProps) {
  return (
    <SectionCard title="Тексты" description="Переопределения текстов Mini App в локальном черновике.">
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-md bg-panel px-3 py-2">
            <p className="text-xs text-slate-500">Переопределения</p>
            <p className="mt-1 text-sm font-medium text-ink">{textSummary.hasOverrides ? "Есть" : "Нет"}</p>
          </div>
          <div className="rounded-md bg-panel px-3 py-2">
            <p className="text-xs text-slate-500">Группы с кастомным текстом</p>
            <p className="mt-1 text-sm font-medium text-ink">
              {textSummary.groupsWithOverridesCount} из {textSummary.totalGroups}
            </p>
          </div>
        </div>

        <p className="text-sm text-slate-600">
          Пустые поля используют тексты выбранного дизайна или базовые тексты.
        </p>

        {textSummary.groupTitles.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {textSummary.groupTitles.map((title) => (
              <StatusBadge key={title} label={title} tone="muted" />
            ))}
          </div>
        ) : (
          <StatusBadge label="Используются дефолтные тексты дизайна" tone="muted" />
        )}

        <Link
          href="/settings#copy"
          className="inline-flex rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink hover:bg-panel"
        >
          Редактировать тексты
        </Link>
      </div>
    </SectionCard>
  );
}
