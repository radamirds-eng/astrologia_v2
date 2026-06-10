import { MINI_APP_DESIGN_CATALOG, type TenantRuntimeConfig } from "@astro/api-contracts";
import { StatusBadge } from "@/components/StatusBadge";
import { buildMiniAppPreviewUrl } from "../previewLink";
import { fieldClassName, labelClassName } from "./formFields";

type AdvancedSectionProps = {
  config: TenantRuntimeConfig;
  usesApiMode: boolean;
  onUpdateDesignId: (designId: string) => void;
  onCopyJson: () => void;
  onReset: () => void;
  sessionPermissions?: string[];
};

export function AdvancedSection({
  config,
  usesApiMode,
  onUpdateDesignId,
  onCopyJson,
  onReset,
  sessionPermissions
}: AdvancedSectionProps) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        Расширенные действия для отладки и экспорта. Основная настройка выполняется в секциях выше.
      </p>
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
        Изменение JSON напрямую может сломать конфигурацию. Используйте только для отладки.{" "}
        {usesApiMode
          ? "Черновик сохраняется на backend через «Сохранить черновик»; публикация — через «Опубликовать»."
          : "Все данные остаются локальными — backend не подключён."}
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className={labelClassName}>ID дизайна (raw)</span>
          <select
            value={config.design.activeDesignId}
            onChange={(event) => onUpdateDesignId(event.target.value)}
            className={fieldClassName}
          >
            {MINI_APP_DESIGN_CATALOG.map((design) => (
              <option key={design.id} value={design.id}>
                {design.id}
              </option>
            ))}
          </select>
        </label>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={onCopyJson} className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink">
          Копировать JSON
        </button>
        <button type="button" onClick={onReset} className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink">
          Сбросить черновик
        </button>
      </div>
      <div>
        <p className="text-sm text-slate-600">Текущая preview-ссылка:</p>
        <code className="mt-2 block break-all rounded-lg border border-line bg-panel p-3 text-xs text-ink">
          {buildMiniAppPreviewUrl(config)}
        </code>
      </div>

      {sessionPermissions && sessionPermissions.length > 0 ? (
        <details className="rounded-lg border border-line bg-panel p-4">
          <summary className="cursor-pointer text-sm font-semibold text-ink">Debug: session permissions</summary>
          <div className="mt-3 flex flex-wrap gap-2">
            {sessionPermissions.map((permission) => (
              <StatusBadge key={permission} label={permission} tone="muted" />
            ))}
          </div>
        </details>
      ) : null}
    </div>
  );
}
