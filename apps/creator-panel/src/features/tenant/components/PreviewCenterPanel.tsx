"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_TENANT_RUNTIME_CONFIG,
  MINI_APP_DESIGN_CATALOG,
  type TenantRuntimeConfig
} from "@astro/api-contracts";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { EmptyState } from "@/components/EmptyState";
import { previewPageBadges } from "@/config/demoPageLabels";
import { previewScreenRoutes } from "../mockPanelData";
import { buildMiniAppPreviewUrl, buildMiniAppPreviewUrlForPath } from "../previewLink";
import { openPreviewWithDesign } from "./DesignCardPicker";
import { loadTenantConfigDraft, hasTenantConfigDraft } from "../tenantStorage";

export function PreviewCenterPanel() {
  const [config, setConfig] = useState<TenantRuntimeConfig>(DEFAULT_TENANT_RUNTIME_CONFIG);
  const [copyStatus, setCopyStatus] = useState<string | null>(null);
  const [hasLocalDraft, setHasLocalDraft] = useState(true);

  useEffect(() => {
    setConfig(loadTenantConfigDraft());
    setHasLocalDraft(hasTenantConfigDraft());
  }, []);

  async function handleCopyUrl(url: string) {
    try {
      await navigator.clipboard.writeText(url);
      setCopyStatus("Ссылка скопирована в буфер обмена.");
    } catch {
      setCopyStatus("Не удалось скопировать ссылку.");
    }
  }

  const basePreviewUrl = buildMiniAppPreviewUrl(config);

  return (
    <div className="space-y-6">
      {!hasLocalDraft ? (
        <EmptyState
          title="Локальный черновик не настроен"
          description="Откройте конструктор, настройте бренд и продукты и нажмите «Сохранить локально». После этого preview-ссылки будут отражать ваш черновик."
        />
      ) : null}

      <SectionCard
        title="Как работает превью"
        description="Превью передаёт текущий локальный черновик в Mini App через query-параметр tenantPreview."
      >
        <p className="text-sm text-slate-600">
          Creator Panel кодирует конфигурацию в base64url JSON и добавляет её в URL Mini App. Mini App читает параметр
          при открытии и применяет бренд, дизайн, тексты и продукты без сохранения на backend.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {previewPageBadges.map((badge) => (
            <StatusBadge key={badge.label} label={badge.label} tone={badge.tone} />
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Дизайны" description="Откройте превью с выбранным дизайном, не меняя черновик в конструкторе.">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {MINI_APP_DESIGN_CATALOG.map((design) => {
            const isActive = config.design.activeDesignId === design.id;

            return (
              <article key={design.id} className="rounded-lg border border-line bg-white p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="text-base font-semibold text-ink">{design.name}</h3>
                    <p className="mt-1 text-xs text-slate-400">{design.id}</p>
                  </div>
                  {isActive ? <StatusBadge label="Активный" tone="good" /> : null}
                </div>
                <p className="mt-3 text-sm text-slate-600">{design.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => openPreviewWithDesign(config, design.id)}
                    className="rounded-md bg-ink px-3 py-1.5 text-sm font-medium text-white"
                  >
                    {design.previewLabel ?? "Открыть превью"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </SectionCard>

      <SectionCard title="Экраны Mini App" description="Копируйте ссылку на конкретный экран с текущим черновиком.">
        <div className="space-y-3">
          {previewScreenRoutes.map((screen) => {
            const url = buildMiniAppPreviewUrlForPath(config, screen.path);

            return (
              <div
                key={screen.path}
                className="flex flex-col gap-2 rounded-md border border-line bg-panel p-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink">{screen.label}</p>
                  <p className="mt-1 break-all text-xs text-slate-500 sm:truncate">{url}</p>
                </div>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(url)}
                    className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink"
                  >
                    Копировать
                  </button>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-md bg-ink px-3 py-1.5 text-sm font-medium text-white"
                  >
                    Открыть
                  </a>
                </div>
              </div>
            );
          })}
        </div>
        {copyStatus ? <p className="mt-3 text-sm text-slate-600">{copyStatus}</p> : null}
      </SectionCard>

      <SectionCard title="Базовая preview-ссылка">
        <p className="break-all text-sm text-slate-600">{basePreviewUrl}</p>
        <button
          type="button"
          onClick={() => handleCopyUrl(basePreviewUrl)}
          className="mt-3 rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink"
        >
          Копировать базовую ссылку
        </button>
      </SectionCard>
    </div>
  );
}
