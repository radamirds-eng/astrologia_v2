import Link from "next/link";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import type { OverviewAction, OverviewActionPriority } from "../../overviewNextSteps";

type OverviewNextStepsProps = {
  actions: OverviewAction[];
};

const priorityLabels: Record<OverviewActionPriority, string> = {
  high: "Высокий приоритет",
  medium: "Средний приоритет",
  low: "Низкий приоритет",
  demo: "Демо"
};

const priorityTones: Record<OverviewActionPriority, "danger" | "warning" | "muted" | "good"> = {
  high: "danger",
  medium: "warning",
  low: "muted",
  demo: "good"
};

const priorityBorderClasses: Record<OverviewActionPriority, string> = {
  high: "border-rose-200",
  medium: "border-amber-200",
  low: "border-slate-200",
  demo: "border-emerald-200"
};

export function OverviewNextSteps({ actions }: OverviewNextStepsProps) {
  return (
    <SectionCard title="Что сделать дальше" description="Следующие шаги на основе текущего локального черновика.">
      <div className="grid gap-3 md:grid-cols-2">
        {actions.map((action) => (
          <Link
            key={action.id}
            href={action.href}
            className={`block rounded-lg border bg-white p-4 transition hover:bg-panel ${priorityBorderClasses[action.priority]}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="text-sm font-semibold text-ink">{action.title}</h3>
              <StatusBadge label={priorityLabels[action.priority]} tone={priorityTones[action.priority]} />
            </div>
            <p className="mt-2 text-sm text-slate-600">{action.description}</p>
          </Link>
        ))}
      </div>
    </SectionCard>
  );
}
