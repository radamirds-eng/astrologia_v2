import { DataTable } from "@/components/DataTable";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import type { FinanceTransactionRow } from "../../mockFinanceData";

type FinanceTransactionsProps = {
  transactions: FinanceTransactionRow[];
};

const typeLabels: Record<FinanceTransactionRow["type"], string> = {
  payment: "Оплата",
  commission: "Комиссия",
  refund: "Возврат",
  payout: "Выплата"
};

const statusLabels: Record<FinanceTransactionRow["status"], string> = {
  paid: "Оплачено",
  pending: "Ожидает",
  processed: "Обработано",
  refunded: "Возвращено",
  demo: "Демо"
};

function statusTone(status: FinanceTransactionRow["status"]): "good" | "warning" | "muted" {
  if (status === "paid" || status === "processed") return "good";
  if (status === "pending") return "warning";
  return "muted";
}

export function FinanceTransactions({ transactions }: FinanceTransactionsProps) {
  return (
    <SectionCard title="Транзакции" description="Демо-список платежей, комиссий, возвратов и выплат.">
      <div className="space-y-4 lg:hidden">
        {transactions.map((txn) => (
          <div key={txn.id} className="rounded-md border border-line bg-panel p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-ink">{txn.description}</p>
                <p className="mt-1 break-all text-xs text-slate-500">
                  {txn.date} · order id: {txn.orderId}
                </p>
              </div>
              <p className="text-sm font-medium text-ink">{txn.amount}</p>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <StatusBadge label={typeLabels[txn.type]} tone="muted" />
              <StatusBadge label={statusLabels[txn.status]} tone={statusTone(txn.status)} />
            </div>
          </div>
        ))}
      </div>

      <div className="hidden lg:block">
        <DataTable
          columns={["Дата", "Тип", "Описание", "order id", "Сумма", "Статус"]}
          rows={transactions}
          renderRow={(txn) => (
            <tr key={txn.id}>
              <td className="whitespace-nowrap px-4 py-3 text-slate-700">{txn.date}</td>
              <td className="px-4 py-3 text-slate-700">{typeLabels[txn.type]}</td>
              <td className="px-4 py-3 text-slate-700">{txn.description}</td>
              <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{txn.orderId}</td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-700">{txn.amount}</td>
              <td className="px-4 py-3">
                <StatusBadge label={statusLabels[txn.status]} tone={statusTone(txn.status)} />
              </td>
            </tr>
          )}
        />
      </div>
    </SectionCard>
  );
}
