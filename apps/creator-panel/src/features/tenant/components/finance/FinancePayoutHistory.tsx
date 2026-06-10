import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import type { FinancePayoutHistoryItem } from "../../mockFinanceData";

type FinancePayoutHistoryProps = {
  items: FinancePayoutHistoryItem[];
};

export function FinancePayoutHistory({ items }: FinancePayoutHistoryProps) {
  return (
    <SectionCard
      title="История выплат"
      description="Выплаты пока не подключены. В пилоте выплаты можно вести вручную, а backend позже должен хранить payout ledger."
    >
      {items.length > 0 ? (
        <ul className="space-y-2">
          {items.map((item) => (
            <li key={item.id} className="rounded-md border border-line bg-panel px-3 py-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-ink">{item.amount}</p>
                  <p className="mt-1 text-xs text-slate-500">{item.date}</p>
                </div>
                <StatusBadge label={item.status} tone="warning" />
              </div>
              <p className="mt-2 text-sm text-slate-600">{item.note}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-slate-600">История выплат появится после подключения backend payout ledger.</p>
      )}
    </SectionCard>
  );
}
