import { DataTable } from "@/components/DataTable";
import { SectionCard } from "@/components/SectionCard";
import type { AnalyticsTrafficRow } from "../../mockAnalyticsData";

type AnalyticsTrafficSourcesProps = {
  traffic: AnalyticsTrafficRow[];
};

export function AnalyticsTrafficSources({ traffic }: AnalyticsTrafficSourcesProps) {
  return (
    <SectionCard title="Источники трафика" description="Демо-распределение визитов по каналам.">
      <DataTable
        columns={["Источник", "Визиты", "Доля", "Конверсия"]}
        rows={traffic}
        renderRow={(row) => (
          <tr key={row.source}>
            <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{row.source}</td>
            <td className="px-4 py-3 text-slate-700">{row.visits.toLocaleString("ru-RU")}</td>
            <td className="px-4 py-3 text-slate-700">{row.share}</td>
            <td className="px-4 py-3 text-slate-700">{row.conversion}</td>
          </tr>
        )}
      />
    </SectionCard>
  );
}
