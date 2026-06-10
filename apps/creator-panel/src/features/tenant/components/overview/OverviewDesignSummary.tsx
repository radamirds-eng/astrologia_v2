import Link from "next/link";
import type { MiniAppDesignMetadata } from "@astro/api-contracts";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";

type OverviewDesignSummaryProps = {
  activeDesign: MiniAppDesignMetadata | undefined;
  activeDesignId: string;
};

export function OverviewDesignSummary({ activeDesign, activeDesignId }: OverviewDesignSummaryProps) {
  const isWireframe = activeDesignId === "wireframe";

  return (
    <SectionCard title="Активный дизайн" description="Визуальный стиль, который сейчас применяется в Mini App preview.">
      <div className="space-y-3">
        <div>
          <p className="text-lg font-semibold text-ink">{activeDesign?.name ?? activeDesignId}</p>
          <p className="mt-1 break-all text-xs text-slate-400">
            <span className="font-medium text-slate-500">design id:</span> {activeDesignId}
          </p>
        </div>

        {activeDesign ? (
          <>
            <p className="text-sm text-slate-600">{activeDesign.description}</p>
            <p className="text-sm text-slate-500">
              <span className="font-medium text-slate-600">Настроение:</span> {activeDesign.mood}
            </p>
          </>
        ) : null}

        {isWireframe ? (
          <div className="rounded-md border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-800">
            Wireframe — технический режим. Для пилотного показа выберите один из 5 визуальных дизайнов.
          </div>
        ) : (
          <StatusBadge label="Визуальный дизайн выбран" tone="good" />
        )}

        <div className="flex flex-wrap gap-2">
          <Link
            href="/settings#design"
            className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink hover:bg-panel"
          >
            Изменить дизайн
          </Link>
          <Link
            href="/preview"
            className="rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink hover:bg-panel"
          >
            Центр превью
          </Link>
        </div>
      </div>
    </SectionCard>
  );
}
