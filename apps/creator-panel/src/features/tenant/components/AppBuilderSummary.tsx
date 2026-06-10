import { MINI_APP_DESIGN_CATALOG, type TenantRuntimeConfig } from "@astro/api-contracts";

type AppBuilderSummaryProps = {
  config: TenantRuntimeConfig;
  statusMessage: string | null;
  onSaveLocally: () => void;
  onReset: () => void;
  onCopyJson: () => void;
  onOpenPreview: () => void;
};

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

export function AppBuilderSummary({
  config,
  statusMessage,
  onSaveLocally,
  onReset,
  onCopyJson,
  onOpenPreview
}: AppBuilderSummaryProps) {
  const activeDesign =
    MINI_APP_DESIGN_CATALOG.find((design) => design.id === config.design.activeDesignId) ??
    MINI_APP_DESIGN_CATALOG[0];
  const enabledProductsCount = config.products.filter((product) => product.enabled).length;

  return (
    <div className="rounded-lg border border-line bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-semibold text-ink">Обзор приложения</h2>
          <p className="mt-1 text-sm text-slate-500">
            Сохранение локально влияет только на Creator Panel. «Открыть превью» отправляет текущую конфигурацию в Mini
            App. Backend save пока не подключён.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={onSaveLocally} className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-white">
            Save locally
          </button>
          <button
            type="button"
            onClick={onOpenPreview}
            className="rounded-md border border-line bg-panel px-4 py-2 text-sm font-medium text-ink"
          >
            Open Mini App Preview
          </button>
          <button type="button" onClick={onReset} className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink">
            Reset to default
          </button>
          <button type="button" onClick={onCopyJson} className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink">
            Copy JSON
          </button>
        </div>
      </div>

      <dl className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <div className="rounded-md bg-panel px-3 py-2">
          <dt className="text-xs text-slate-500">Название приложения</dt>
          <dd className="mt-1 text-sm font-medium text-ink">{config.brand.appName}</dd>
        </div>
        <div className="rounded-md bg-panel px-3 py-2">
          <dt className="text-xs text-slate-500">Активный дизайн</dt>
          <dd className="mt-1 text-sm font-medium text-ink">
            {activeDesign?.name ?? config.design.activeDesignId}
            <span className="ml-1 text-xs text-slate-400">({config.design.activeDesignId})</span>
          </dd>
        </div>
        <div className="rounded-md bg-panel px-3 py-2">
          <dt className="text-xs text-slate-500">Включённые продукты</dt>
          <dd className="mt-1 text-sm font-medium text-ink">{enabledProductsCount}</dd>
        </div>
        <div className="rounded-md bg-panel px-3 py-2">
          <dt className="text-xs text-slate-500">Валюта</dt>
          <dd className="mt-1 text-sm font-medium text-ink">{config.payments.currency}</dd>
        </div>
        <div className="rounded-md bg-panel px-3 py-2">
          <dt className="text-xs text-slate-500">Последнее сохранение</dt>
          <dd className="mt-1 text-sm font-medium text-ink">{formatUpdatedAt(config.updatedAt)}</dd>
        </div>
      </dl>

      {statusMessage ? <p className="mt-4 text-sm text-slate-600">{statusMessage}</p> : null}
    </div>
  );
}
