import { MINI_APP_DESIGN_CATALOG, type TenantRuntimeConfig } from "@astro/api-contracts";
import { StatusBadge } from "@/components/StatusBadge";

export type DraftStatus = "dirty" | "saved" | "reset" | "published";

type BuilderActionBarProps = {
  config: TenantRuntimeConfig;
  draftStatus: DraftStatus;
  usesApiMode: boolean;
  publishedAt: string | null;
  canPublish: boolean;
  isSaving: boolean;
  isPublishing: boolean;
  onSaveDraft: () => void;
  onPublish: () => void;
  onReset: () => void;
  onCopyJson: () => void;
  onOpenPreview: () => void;
};

function formatUpdatedAt(value: string | null) {
  if (!value) {
    return "—";
  }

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

function getStatusLine(draftStatus: DraftStatus, usesApiMode: boolean) {
  if (draftStatus === "dirty") {
    return { label: "Есть несохранённые изменения", tone: "warning" as const };
  }

  if (draftStatus === "published") {
    return { label: "Приложение опубликовано", tone: "good" as const };
  }

  if (draftStatus === "saved") {
    return {
      label: usesApiMode ? "Черновик сохранён на backend" : "Черновик сохранён локально",
      tone: "good" as const
    };
  }

  return { label: "Сброшено к демо-настройкам", tone: "muted" as const };
}

export function BuilderActionBar({
  config,
  draftStatus,
  usesApiMode,
  publishedAt,
  canPublish,
  isSaving,
  isPublishing,
  onSaveDraft,
  onPublish,
  onReset,
  onCopyJson,
  onOpenPreview
}: BuilderActionBarProps) {
  const activeDesign =
    MINI_APP_DESIGN_CATALOG.find((design) => design.id === config.design.activeDesignId) ??
    MINI_APP_DESIGN_CATALOG[0];
  const enabledProductsCount = config.products.filter((product) => product.enabled).length;
  const statusLine = getStatusLine(draftStatus, usesApiMode);

  return (
    <div className="sticky top-[52px] z-10 rounded-lg border border-line bg-white/95 p-4 shadow-sm backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <StatusBadge label={statusLine.label} tone={statusLine.tone} />
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={onSaveDraft}
            disabled={isSaving || isPublishing}
            className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
          >
            {isSaving ? "Сохранение…" : usesApiMode ? "Сохранить черновик" : "Сохранить локально"}
          </button>
          <button
            type="button"
            onClick={onPublish}
            disabled={!usesApiMode || !canPublish || isSaving || isPublishing || draftStatus === "dirty"}
            className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink disabled:opacity-60"
            title={
              !usesApiMode
                ? "Публикация доступна в API-режиме"
                : !canPublish
                  ? "Нет права publish_tenant"
                  : undefined
            }
          >
            {isPublishing ? "Публикация…" : "Опубликовать"}
          </button>
          <button
            type="button"
            onClick={onOpenPreview}
            className="rounded-md border border-line bg-panel px-4 py-2 text-sm font-medium text-ink"
          >
            Открыть превью
          </button>
          <button type="button" onClick={onCopyJson} className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink">
            Копировать JSON
          </button>
          <button type="button" onClick={onReset} className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink">
            Сбросить
          </button>
        </div>
      </div>

      <dl className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-md bg-panel px-3 py-2">
          <dt className="text-xs text-slate-500">Приложение</dt>
          <dd className="mt-1 truncate text-sm font-medium text-ink">{config.brand.appName}</dd>
        </div>
        <div className="rounded-md bg-panel px-3 py-2">
          <dt className="text-xs text-slate-500">Дизайн</dt>
          <dd className="mt-1 truncate text-sm font-medium text-ink">{activeDesign?.name ?? config.design.activeDesignId}</dd>
        </div>
        <div className="rounded-md bg-panel px-3 py-2">
          <dt className="text-xs text-slate-500">Активные продукты</dt>
          <dd className="mt-1 text-sm font-medium text-ink">{enabledProductsCount}</dd>
        </div>
        <div className="rounded-md bg-panel px-3 py-2">
          <dt className="text-xs text-slate-500">Последнее сохранение</dt>
          <dd className="mt-1 text-sm font-medium text-ink">{formatUpdatedAt(config.updatedAt)}</dd>
        </div>
        <div className="rounded-md bg-panel px-3 py-2">
          <dt className="text-xs text-slate-500">Опубликовано</dt>
          <dd className="mt-1 text-sm font-medium text-ink">{formatUpdatedAt(publishedAt)}</dd>
        </div>
      </dl>
    </div>
  );
}
