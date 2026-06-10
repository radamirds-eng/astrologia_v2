import { DataTable } from "@/components/DataTable";
import { SectionCard } from "@/components/SectionCard";
import type { FinanceProductRevenueRow } from "../../mockFinanceData";

type FinanceProductRevenueProps = {
  products: FinanceProductRevenueRow[];
};

export function FinanceProductRevenue({ products }: FinanceProductRevenueProps) {
  return (
    <SectionCard title="Выручка по продуктам" description="Демо-выручка по каноническим продуктам Mini App.">
      <div className="space-y-4 lg:hidden">
        {products.map((row) => (
          <div key={row.product} className="rounded-md border border-line bg-panel p-4">
            <p className="text-sm font-semibold text-ink">{row.product}</p>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <div>
                <dt className="text-slate-500">Оплаченные разборы</dt>
                <dd className="font-medium text-ink">{row.paidOrders}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Выручка</dt>
                <dd className="font-medium text-ink">{row.revenue}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Средний чек</dt>
                <dd className="font-medium text-ink">{row.averageCheck}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Доля</dt>
                <dd className="font-medium text-ink">{row.share}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>

      <div className="hidden lg:block">
        <DataTable
          columns={["Продукт", "Оплаченные разборы", "Выручка", "Средний чек", "Доля"]}
          rows={products}
          renderRow={(row) => (
            <tr key={row.product}>
              <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{row.product}</td>
              <td className="px-4 py-3 text-slate-700">{row.paidOrders}</td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-700">{row.revenue}</td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-700">{row.averageCheck}</td>
              <td className="px-4 py-3 text-slate-700">{row.share}</td>
            </tr>
          )}
        />
      </div>
    </SectionCard>
  );
}
