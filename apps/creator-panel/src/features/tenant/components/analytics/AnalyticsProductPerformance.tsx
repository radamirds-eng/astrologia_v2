import { DataTable } from "@/components/DataTable";
import { SectionCard } from "@/components/SectionCard";
import type { AnalyticsProductRow } from "../../mockAnalyticsData";

type AnalyticsProductPerformanceProps = {
  products: AnalyticsProductRow[];
};

export function AnalyticsProductPerformance({ products }: AnalyticsProductPerformanceProps) {
  return (
    <SectionCard title="Эффективность продуктов" description="Демо-данные по каноническим продуктам Mini App.">
      <div className="space-y-4 lg:hidden">
        {products.map((row) => (
          <div key={row.product} className="rounded-md border border-line bg-panel p-4">
            <p className="text-sm font-semibold text-ink">{row.product}</p>
            <dl className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <div>
                <dt className="text-slate-500">Просмотры</dt>
                <dd className="font-medium text-ink">{row.views}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Начала формы</dt>
                <dd className="font-medium text-ink">{row.formStarts}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Генерации</dt>
                <dd className="font-medium text-ink">{row.generations}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Оплаты</dt>
                <dd className="font-medium text-ink">{row.payments}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Выручка</dt>
                <dd className="font-medium text-ink">{row.revenue}</dd>
              </div>
              <div>
                <dt className="text-slate-500">Конверсия</dt>
                <dd className="font-medium text-ink">{row.conversion}</dd>
              </div>
            </dl>
          </div>
        ))}
      </div>

      <div className="hidden lg:block">
        <DataTable
          columns={["Продукт", "Просмотры", "Начала формы", "Генерации", "Оплаты", "Выручка", "Конверсия"]}
          rows={products}
          renderRow={(row) => (
            <tr key={row.product}>
              <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{row.product}</td>
              <td className="px-4 py-3 text-slate-700">{row.views}</td>
              <td className="px-4 py-3 text-slate-700">{row.formStarts}</td>
              <td className="px-4 py-3 text-slate-700">{row.generations}</td>
              <td className="px-4 py-3 text-slate-700">{row.payments}</td>
              <td className="whitespace-nowrap px-4 py-3 text-slate-700">{row.revenue}</td>
              <td className="px-4 py-3 text-slate-700">{row.conversion}</td>
            </tr>
          )}
        />
      </div>
    </SectionCard>
  );
}
