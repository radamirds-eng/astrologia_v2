import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import type { FinancePayoutStatusInfo } from "../../mockFinanceData";

type FinancePayoutStatusProps = {
  payoutStatus: FinancePayoutStatusInfo;
};

export function FinancePayoutStatus({ payoutStatus }: FinancePayoutStatusProps) {
  return (
    <SectionCard title="Статус выплат" description="Демо-статус payout. Изменение состояния не реализовано.">
      <div className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <StatusBadge label={payoutStatus.currentStatus} tone="warning" />
          <StatusBadge label="Manual payout в пилоте" tone="muted" />
        </div>
        <p className="text-sm text-slate-600">{payoutStatus.pilotNote}</p>
        <div>
          <p className="mb-2 text-xs font-medium uppercase tracking-normal text-slate-500">
            Будущие состояния payout
          </p>
          <div className="flex flex-wrap gap-2">
            {payoutStatus.futureStates.map((state) => (
              <StatusBadge key={state.id} label={state.label} tone="muted" />
            ))}
          </div>
        </div>
      </div>
    </SectionCard>
  );
}
