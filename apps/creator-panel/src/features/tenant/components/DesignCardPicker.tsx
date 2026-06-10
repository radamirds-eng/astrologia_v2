import { MINI_APP_DESIGN_CATALOG, type MiniAppDesignMetadata, type TenantRuntimeConfig } from "@astro/api-contracts";
import { buildMiniAppPreviewUrl } from "../previewLink";

type DesignCardPickerProps = {
  config: TenantRuntimeConfig;
  onSelectDesign: (designId: string) => void;
  onPreviewDesign: (designId: string) => void;
};

function getDesignDisplayName(design: MiniAppDesignMetadata) {
  if (design.id === "wireframe") {
    return "Wireframe — технический режим для проверки структуры";
  }

  return design.name;
}

export function DesignCardPicker({ config, onSelectDesign, onPreviewDesign }: DesignCardPickerProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {MINI_APP_DESIGN_CATALOG.map((design) => {
        const isSelected = config.design.activeDesignId === design.id;

        return (
          <article
            key={design.id}
            className={`rounded-lg border p-4 transition ${
              isSelected ? "border-ink bg-panel shadow-sm ring-1 ring-ink" : "border-line bg-white"
            }`}
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-base font-semibold text-ink">{getDesignDisplayName(design)}</h3>
                <p className="mt-1 text-xs text-slate-400">{design.id}</p>
              </div>
              {isSelected ? (
                <span className="rounded-full bg-ink px-2 py-0.5 text-xs font-medium text-white">Выбран</span>
              ) : null}
            </div>
            <p className="mt-3 text-sm text-slate-600">{design.description}</p>
            <div className="mt-3 space-y-1 text-xs text-slate-500">
              <p>
                <span className="font-medium text-slate-600">Настроение:</span> {design.mood}
              </p>
              <p>
                <span className="font-medium text-slate-600">Рекомендуется для:</span> {design.recommendedFor}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => onSelectDesign(design.id)}
                className={`rounded-md px-3 py-1.5 text-sm font-medium ${
                  isSelected ? "border border-line bg-white text-ink" : "bg-ink text-white"
                }`}
              >
                {isSelected ? "Активный дизайн" : "Выбрать"}
              </button>
              <button
                type="button"
                onClick={() => onPreviewDesign(design.id)}
                className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink"
              >
                {design.previewLabel ?? "Открыть превью"}
              </button>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function previewConfigWithDesign(config: TenantRuntimeConfig, designId: string) {
  return {
    ...config,
    design: {
      ...config.design,
      activeDesignId: designId
    }
  };
}

export function openPreviewWithDesign(config: TenantRuntimeConfig, designId: string) {
  const previewUrl = buildMiniAppPreviewUrl(previewConfigWithDesign(config, designId));
  window.open(previewUrl, "_blank", "noopener,noreferrer");
}
