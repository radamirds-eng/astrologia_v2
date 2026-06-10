import { DashboardShell } from "@/components/DashboardShell";
import { DataTable } from "@/components/DataTable";
import { ErrorBlock } from "@/components/ErrorBlock";
import { MetricCard } from "@/components/MetricCard";
import { SectionCard } from "@/components/SectionCard";
import { parseDateRange } from "@/config/dateRanges";
import { creatorRepository } from "@/features/dataSource";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default async function ReadingsPage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);
  const modesResult = await creatorRepository.getReadingModeMetrics(period);
  const rankedModes = modesResult.ok ? [...modesResult.data].sort((a, b) => b.conversionRate - a.conversionRate) : [];
  const bestMode = rankedModes[0];
  const weakestMode = rankedModes[rankedModes.length - 1];

  return (
    <DashboardShell dateRange={period} requiredPermission="view_dashboard">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Readings</h1>
          <p className="mt-1 text-sm text-slate-500">Reading mode performance for the five audience Mini App modes.</p>
        </div>
        {modesResult.ok ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <MetricCard label="Best mode" value={bestMode?.titleRu ?? "n/a"} helper={bestMode ? `${bestMode.conversionRate.toFixed(1)}% conversion` : undefined} />
              <MetricCard label="Weakest mode" value={weakestMode?.titleRu ?? "n/a"} helper={weakestMode ? `${weakestMode.conversionRate.toFixed(1)}% conversion` : undefined} />
            </div>
            <SectionCard title="Mode Performance">
              <DataTable
                columns={["Rank", "Mode", "Starts", "Submissions", "Ready", "Saved", "Full clicks", "Paid orders", "Conversion"]}
                rows={rankedModes}
                renderRow={(mode) => (
                  <tr key={mode.modeId}>
                    <td className="px-4 py-3 text-slate-700">{rankedModes.findIndex((item) => item.modeId === mode.modeId) + 1}</td>
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{mode.titleRu}</td>
                    <td className="px-4 py-3 text-slate-700">{mode.starts}</td>
                    <td className="px-4 py-3 text-slate-700">{mode.submissions}</td>
                    <td className="px-4 py-3 text-slate-700">{mode.ready}</td>
                    <td className="px-4 py-3 text-slate-700">{mode.saved}</td>
                    <td className="px-4 py-3 text-slate-700">{mode.fullClicks}</td>
                    <td className="px-4 py-3 text-slate-700">{mode.paidOrders}</td>
                    <td className="px-4 py-3 text-slate-700">{mode.conversionRate.toFixed(1)}%</td>
                  </tr>
                )}
              />
            </SectionCard>
          </>
        ) : (
          <ErrorBlock error={modesResult.error} />
        )}
      </div>
    </DashboardShell>
  );
}
