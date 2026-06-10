import Link from "next/link";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { getOverviewDeepLink } from "../../overviewDeepLinks";
import type { SetupValidationItem, SetupValidationStatus } from "../../setupValidation";

type OverviewSetupProgressProps = {
  items: SetupValidationItem[];
};

function statusLabel(status: SetupValidationStatus) {
  if (status === "done") return "Готово";
  if (status === "recommended") return "Рекомендуется заполнить";
  return "Backend позже";
}

function statusTone(status: SetupValidationStatus): "good" | "warning" | "muted" {
  if (status === "done") return "good";
  if (status === "recommended") return "warning";
  return "muted";
}

export function OverviewSetupProgress({ items }: OverviewSetupProgressProps) {
  const doneCount = items.filter((item) => item.status === "done").length;
  const scorableCount = items.filter((item) => item.status !== "backend_later").length;

  return (
    <SectionCard
      title="Прогресс настройки"
      description={`Выполнено ${doneCount} из ${scorableCount} пунктов (без учёта backend-позже).`}
    >
      <ul className="space-y-2">
        {items.map((item) => {
          const deepLink = getOverviewDeepLink(item.id, item.status);

          return (
            <li
              key={item.id}
              className="flex flex-col gap-3 rounded-md bg-panel px-3 py-3 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-ink">{item.label}</p>
                {item.detail ? <p className="mt-0.5 text-xs text-slate-500">{item.detail}</p> : null}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StatusBadge label={statusLabel(item.status)} tone={statusTone(item.status)} />
                {deepLink.href ? (
                  <Link
                    href={deepLink.href}
                    className="rounded-md border border-line bg-white px-3 py-1.5 text-xs font-medium text-ink hover:bg-panel"
                  >
                    {deepLink.actionLabel}
                  </Link>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </SectionCard>
  );
}
