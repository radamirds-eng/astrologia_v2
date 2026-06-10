import { MINI_APP_DESIGN_CATALOG, type TenantRuntimeConfig } from "@astro/api-contracts";
import { buildMiniAppPreviewUrl } from "../previewLink";
import { fieldClassName, labelClassName } from "./formFields";

type AdvancedSectionProps = {
  config: TenantRuntimeConfig;
  onUpdateDesignId: (designId: string) => void;
  onCopyJson: () => void;
  onReset: () => void;
};

export function AdvancedSection({ config, onUpdateDesignId, onCopyJson, onReset }: AdvancedSectionProps) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        Расширенные действия для отладки и экспорта. Основная настройка выполняется в секциях выше.
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        <label className="block">
          <span className={labelClassName}>Active design id (raw)</span>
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
          Copy JSON
        </button>
        <button type="button" onClick={onReset} className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink">
          Reset to default
        </button>
      </div>
      <div>
        <p className="text-sm text-slate-600">Текущая preview-ссылка:</p>
        <code className="mt-2 block overflow-x-auto rounded-lg border border-line bg-panel p-3 text-xs text-ink">
          {buildMiniAppPreviewUrl(config)}
        </code>
      </div>
    </div>
  );
}
