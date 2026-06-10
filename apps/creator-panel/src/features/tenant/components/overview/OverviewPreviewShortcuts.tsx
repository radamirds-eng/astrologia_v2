"use client";

import Link from "next/link";
import type { TenantRuntimeConfig } from "@astro/api-contracts";
import { SectionCard } from "@/components/SectionCard";
import { buildMiniAppPreviewUrlForPath } from "../../previewLink";

const previewShortcuts = [
  { label: "Главная", path: "/" },
  { label: "Каталог", path: "/reports" },
  { label: "Основной продукт", path: "/reports/main_product" },
  { label: "Форма", path: "/flow/birth-step-1" },
  { label: "Результат", path: "/reports/result/report-1" },
  { label: "Профиль", path: "/profile" }
] as const;

type OverviewPreviewShortcutsProps = {
  config: TenantRuntimeConfig;
};

export function OverviewPreviewShortcuts({ config }: OverviewPreviewShortcutsProps) {
  return (
    <SectionCard
      title="Быстрые ссылки превью"
      description="Откройте ключевые экраны Mini App с текущим локальным черновиком через tenantPreview."
    >
      <div className="space-y-3">
        <div className="grid gap-2 sm:grid-cols-2">
          {previewShortcuts.map((screen) => {
            const url = buildMiniAppPreviewUrlForPath(config, screen.path);

            return (
              <div
                key={screen.path}
                className="flex min-w-0 flex-col gap-2 rounded-md border border-line bg-white p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <span className="text-sm font-medium text-ink">{screen.label}</span>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 rounded-md bg-panel px-2.5 py-1 text-xs font-medium text-ink"
                >
                  Открыть
                </a>
              </div>
            );
          })}
        </div>

        <Link
          href="/preview"
          className="inline-flex rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink hover:bg-panel"
        >
          Центр превью
        </Link>
      </div>
    </SectionCard>
  );
}
