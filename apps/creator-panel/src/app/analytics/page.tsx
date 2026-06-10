import { DashboardShell } from "@/components/DashboardShell";
import { DataTable } from "@/components/DataTable";
import { ErrorBlock } from "@/components/ErrorBlock";
import { MetricCard } from "@/components/MetricCard";
import { SectionCard } from "@/components/SectionCard";
import { parseDateRange } from "@/config/dateRanges";
import { analyticsRepository } from "@/features/dataSource";

const formatPercent = (value?: number) => (value === undefined ? "n/a" : `${value.toFixed(1)}%`);

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default async function AnalyticsPage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);
  const stepsResult = await analyticsRepository.getFunnelSteps(period);
  const steps = stepsResult.ok
    ? stepsResult.data.map((step, index, all) => {
        const firstCount = all[0]?.count ?? 0;
        const previousCount = all[index - 1]?.count ?? step.count;
        return {
          ...step,
          previousStepConversionRate: step.previousStepConversionRate ?? (previousCount > 0 ? (step.count / previousCount) * 100 : 0),
          totalConversionRate: step.totalConversionRate ?? (firstCount > 0 ? (step.count / firstCount) * 100 : 0)
        };
      })
    : [];
  const lastStep = steps[steps.length - 1];

  return (
    <DashboardShell dateRange={period} requiredPermission="view_analytics">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Analytics</h1>
          <p className="mt-1 text-sm text-slate-500">Funnel metrics use local demo data. The backend will become the source of truth for validated events.</p>
        </div>
        {stepsResult.ok ? (
          <>
            <div className="grid gap-4 sm:grid-cols-2">
              <MetricCard label="First step count" value={steps[0]?.count ?? 0} helper={steps[0]?.label} />
              <MetricCard label="Total conversion" value={formatPercent(lastStep?.totalConversionRate)} helper={lastStep?.label} />
            </div>
            <SectionCard title="Conversion Funnel" description="Ordered steps from Telegram entry through paid order.">
              <DataTable
                columns={["Step", "Count", "From previous", "From first"]}
                rows={steps}
                renderRow={(step) => (
                  <tr key={step.step}>
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{step.label}</td>
                    <td className="px-4 py-3 text-slate-700">{step.count}</td>
                    <td className="px-4 py-3 text-slate-700">{formatPercent(step.previousStepConversionRate)}</td>
                    <td className="px-4 py-3 text-slate-700">{formatPercent(step.totalConversionRate)}</td>
                  </tr>
                )}
              />
            </SectionCard>
          </>
        ) : (
          <ErrorBlock error={stepsResult.error} />
        )}
      </div>
    </DashboardShell>
  );
}
