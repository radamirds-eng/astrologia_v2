import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { buildSetupValidation, type SetupValidationStatus } from "../setupValidation";
import type { TenantRuntimeConfig } from "@astro/api-contracts";

type SetupValidationPanelProps = {
  config: TenantRuntimeConfig;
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

export function SetupValidationPanel({ config }: SetupValidationPanelProps) {
  const items = buildSetupValidation(config);

  return (
    <SectionCard title="Проверка настройки" description="Рекомендации для пилотного запуска. Сохранение не блокируется.">
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className="flex flex-col gap-2 rounded-md bg-panel px-3 py-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-medium text-ink">{item.label}</p>
              {item.detail ? <p className="mt-0.5 text-xs text-slate-500">{item.detail}</p> : null}
            </div>
            <StatusBadge label={statusLabel(item.status)} tone={statusTone(item.status)} />
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
