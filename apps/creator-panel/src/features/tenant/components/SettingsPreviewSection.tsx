"use client";

import Link from "next/link";
import { useState } from "react";
import type { TenantRuntimeConfig } from "@astro/api-contracts";
import { buildMiniAppPreviewUrl, buildMiniAppPreviewUrlForPath } from "../previewLink";

const compactPreviewRoutes = [
  { label: "Главная", path: "/" },
  { label: "Каталог", path: "/reports" },
  { label: "Полный разбор", path: "/reports/main_product" },
  { label: "Форма", path: "/flow/birth-step-1" },
  { label: "Результат", path: "/reports/result/report-1" },
  { label: "Профиль", path: "/profile" }
] as const;

type SettingsPreviewSectionProps = {
  config: TenantRuntimeConfig;
  onOpenPreview: () => void;
};

export function SettingsPreviewSection({ config, onOpenPreview }: SettingsPreviewSectionProps) {
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const basePreviewUrl = buildMiniAppPreviewUrl(config);

  async function handleCopy(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopyStatus("Ссылка скопирована.");
    } catch {
      setCopyStatus("Не удалось скопировать ссылку.");
    }
  }

  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        Превью передаёт текущий черновик в Mini App через параметр tenantPreview. Для полного центра превью откройте{" "}
        <Link href="/preview" className="font-medium text-ink underline">
          Центр превью
        </Link>
        .
      </p>

      <div className="rounded-md border border-line bg-panel p-3">
        <p className="text-xs text-slate-500">Текущая ссылка</p>
        <p className="mt-1 break-all text-sm text-ink">{basePreviewUrl}</p>
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={onOpenPreview} className="rounded-md bg-ink px-3 py-1.5 text-sm font-medium text-white">
            Открыть превью
          </button>
          <button
            type="button"
            onClick={() => handleCopy(basePreviewUrl)}
            className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink"
          >
            Копировать ссылку
          </button>
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2">
        {compactPreviewRoutes.map((screen) => {
          const url = buildMiniAppPreviewUrlForPath(config, screen.path);

          return (
            <div key={screen.path} className="flex flex-col gap-2 rounded-md border border-line bg-white p-3 sm:flex-row sm:items-center sm:justify-between">
              <span className="text-sm font-medium text-ink">{screen.label}</span>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(url)}
                  className="rounded-md border border-line px-2.5 py-1 text-xs font-medium text-ink"
                >
                  Копировать
                </button>
                <a href={url} target="_blank" rel="noopener noreferrer" className="rounded-md bg-panel px-2.5 py-1 text-xs font-medium text-ink">
                  Открыть
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {copyStatus ? <p className="text-sm text-slate-600">{copyStatus}</p> : null}
    </div>
  );
}
