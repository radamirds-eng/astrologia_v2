"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  DEFAULT_TENANT_RUNTIME_CONFIG,
  MINI_APP_DESIGN_CATALOG,
  type TenantRuntimeConfig
} from "@astro/api-contracts";
import { MetricCard } from "@/components/MetricCard";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { overviewDemoMetrics } from "../mockPanelData";
import { buildSetupChecklist } from "../overviewChecklist";
import { loadTenantConfigDraft } from "../tenantStorage";

function formatUpdatedAt(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

const quickActions = [
  { href: "/settings", label: "Конструктор" },
  { href: "/preview", label: "Центр превью" },
  { href: "/settings", label: "Редактировать продукты" },
  { href: "/settings", label: "Редактировать тексты" },
  { href: "/analytics", label: "Аналитика (демо)" },
  { href: "/finance", label: "Финансы (демо)" }
] as const;

export function OverviewDashboard() {
  const [config, setConfig] = useState<TenantRuntimeConfig>(DEFAULT_TENANT_RUNTIME_CONFIG);

  useEffect(() => {
    setConfig(loadTenantConfigDraft());
  }, []);

  const activeDesign =
    MINI_APP_DESIGN_CATALOG.find((design) => design.id === config.design.activeDesignId) ??
    MINI_APP_DESIGN_CATALOG[0];
  const enabledProductsCount = config.products.filter((product) => product.enabled).length;
  const checklist = buildSetupChecklist(config);
  const completedCount = checklist.filter((item) => item.done).length;

  return (
    <div className="space-y-6">
      <SectionCard title="Статус приложения" description="Локальный черновик из Creator Panel. Backend не подключён.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-md bg-panel px-3 py-2">
            <p className="text-xs text-slate-500">Черновик</p>
            <p className="mt-1 text-sm font-medium text-ink">Локальный черновик</p>
            <p className="mt-1 text-xs text-slate-400">{formatUpdatedAt(config.updatedAt)}</p>
          </div>
          <div className="rounded-md bg-panel px-3 py-2">
            <p className="text-xs text-slate-500">Дизайн</p>
            <p className="mt-1 text-sm font-medium text-ink">{activeDesign?.name ?? config.design.activeDesignId}</p>
          </div>
          <div className="rounded-md bg-panel px-3 py-2">
            <p className="text-xs text-slate-500">Активные продукты</p>
            <p className="mt-1 text-sm font-medium text-ink">{enabledProductsCount}</p>
          </div>
          <div className="rounded-md bg-panel px-3 py-2">
            <p className="text-xs text-slate-500">Превью</p>
            <p className="mt-1 text-sm font-medium text-ink">Доступно через tenantPreview</p>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <StatusBadge label="Локальный черновик" tone="warning" />
          <StatusBadge label="Backend не подключён" tone="warning" />
        </div>
      </SectionCard>

      <SectionCard
        title="Чеклист настройки"
        description={`Выполнено ${completedCount} из ${checklist.length} пунктов.`}
      >
        <ul className="space-y-2">
          {checklist.map((item) => (
            <li key={item.id} className="flex items-center justify-between gap-3 rounded-md bg-panel px-3 py-2 text-sm">
              <span className="text-ink">{item.label}</span>
              <StatusBadge
                label={item.done ? "Готово" : "Ожидает"}
                tone={item.done ? "good" : item.id === "backend" ? "warning" : "muted"}
              />
            </li>
          ))}
        </ul>
      </SectionCard>

      <SectionCard title="Быстрые действия">
        <div className="flex flex-wrap gap-2">
          {quickActions.map((action) => (
            <Link
              key={action.label}
              href={action.href}
              className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-panel"
            >
              {action.label}
            </Link>
          ))}
        </div>
      </SectionCard>

      <div>
        <h2 className="mb-4 text-base font-semibold text-ink">Демо-метрики</h2>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
          {overviewDemoMetrics.map((metric) => (
            <MetricCard key={metric.label} label={metric.label} value={metric.value} helper={metric.helper} />
          ))}
        </div>
      </div>

      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        Данные на этом экране демонстрационные. Backend-аналитика будет подключена позже.
      </div>
    </div>
  );
}
