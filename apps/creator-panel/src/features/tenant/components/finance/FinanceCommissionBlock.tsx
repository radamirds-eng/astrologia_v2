import { SectionCard } from "@/components/SectionCard";
import type { FinanceCommission } from "../../mockFinanceData";

type FinanceCommissionBlockProps = {
  commission: FinanceCommission;
};

export function FinanceCommissionBlock({ commission }: FinanceCommissionBlockProps) {
  return (
    <SectionCard
      title="Комиссия платформы"
      description={`Демо-логика комиссии: ${commission.platformFeePercent}% от валовой выручки.`}
    >
      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-md bg-panel px-3 py-3">
          <p className="text-xs text-slate-500">Валовая выручка</p>
          <p className="mt-1 text-sm font-semibold text-ink">{commission.grossRevenue}</p>
        </div>
        <div className="rounded-md bg-panel px-3 py-3">
          <p className="text-xs text-slate-500">Комиссия платформы ({commission.platformFeePercent}%)</p>
          <p className="mt-1 text-sm font-semibold text-ink">{commission.platformCommission}</p>
        </div>
        <div className="rounded-md bg-panel px-3 py-3">
          <p className="text-xs text-slate-500">Доля креатора</p>
          <p className="mt-1 text-sm font-semibold text-ink">{commission.creatorShare}</p>
        </div>
      </div>
    </SectionCard>
  );
}
