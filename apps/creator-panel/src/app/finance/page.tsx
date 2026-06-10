import { DashboardShell } from "@/components/DashboardShell";
import { DataTable } from "@/components/DataTable";
import { EmptyState } from "@/components/EmptyState";
import { ErrorBlock } from "@/components/ErrorBlock";
import { MetricCard } from "@/components/MetricCard";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { parseDateRange } from "@/config/dateRanges";
import type { PaymentStatus, PayoutStatus } from "@/config/types";
import { financeRepository } from "@/features/dataSource";

const formatCurrency = (value: number, currency: string) => new Intl.NumberFormat("ru-RU", { style: "currency", currency, maximumFractionDigits: 0 }).format(value);
const toneForStatus = (status: string) => {
  if (status === "paid" || status === "available") return "good";
  if (status === "failed" || status === "rejected" || status === "refunded" || status === "cancelled") return "danger";
  if (status === "pending" || status === "processing" || status === "requested") return "warning";
  return "muted" as const;
};

const parseOption = <T extends string>(value: string | string[] | undefined, allowed: readonly T[], fallback: T) => {
  const candidate = Array.isArray(value) ? value[0] : value;
  return allowed.includes(candidate as T) ? (candidate as T) : fallback;
};

export const dynamic = "force-dynamic";
export const revalidate = 0;

type PageProps = {
  searchParams?: Record<string, string | string[] | undefined>;
};

export default async function FinancePage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);
  const paymentStatus = parseOption<PaymentStatus | "all">(searchParams?.paymentStatus, ["all", "pending", "processing", "paid", "failed", "refunded", "cancelled"], "all");
  const payoutStatus = parseOption<PayoutStatus | "all">(searchParams?.payoutStatus, ["all", "not_available", "available", "requested", "processing", "paid", "rejected"], "all");
  const [summaryResult, paymentsResult, payoutsResult] = await Promise.all([
    financeRepository.getFinanceSummary(period),
    financeRepository.getPaymentRecords({ period, status: paymentStatus }),
    financeRepository.getPayoutRecords({ period, status: payoutStatus })
  ]);

  return (
    <DashboardShell dateRange={period} requiredPermission="view_finance">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Finance</h1>
          <p className="mt-1 text-sm text-slate-500">Display-only finance data. Real payouts, balances, refunds, and provider state depend on the future backend/payment provider.</p>
        </div>

        <SectionCard title="Finance Warning">
          <p className="text-sm text-slate-600">These values are display-only until the backend connects. The C# backend and payment provider must own real balances, refunds, and payouts.</p>
        </SectionCard>

        {summaryResult.ok ? (
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard label="Gross revenue" value={formatCurrency(summaryResult.data.grossRevenue, summaryResult.data.currency)} />
            <MetricCard label="Platform fee" value={formatCurrency(summaryResult.data.platformFee, summaryResult.data.currency)} />
            <MetricCard label="Creator share" value={formatCurrency(summaryResult.data.creatorShare, summaryResult.data.currency)} />
            <MetricCard label="Available balance" value={formatCurrency(summaryResult.data.availableBalance, summaryResult.data.currency)} helper="Placeholder only" />
            <MetricCard label="Pending balance" value={formatCurrency(summaryResult.data.pendingBalance, summaryResult.data.currency)} />
            <MetricCard label="Paid out" value={formatCurrency(summaryResult.data.paidOut, summaryResult.data.currency)} />
            <MetricCard label="Refunds" value={formatCurrency(summaryResult.data.refunds, summaryResult.data.currency)} />
          </div>
        ) : (
          <ErrorBlock error={summaryResult.error} />
        )}

        <SectionCard title="Finance Filters">
          <form className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
            <input type="hidden" name="period" value={period} />
            <select className="rounded-md border border-line px-3 py-2 text-sm" name="paymentStatus" defaultValue={paymentStatus}>
              {["all", "pending", "processing", "paid", "failed", "refunded", "cancelled"].map((option) => <option key={option} value={option}>Payment: {option}</option>)}
            </select>
            <select className="rounded-md border border-line px-3 py-2 text-sm" name="payoutStatus" defaultValue={payoutStatus}>
              {["all", "not_available", "available", "requested", "processing", "paid", "rejected"].map((option) => <option key={option} value={option}>Payout: {option}</option>)}
            </select>
            <button className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-white" type="submit">Apply</button>
          </form>
        </SectionCard>

        <SectionCard title="Payment Records" description="Demo payment rows include every planned status. No real provider is connected.">
          {paymentsResult.ok ? (
            paymentsResult.data.length > 0 ? (
              <DataTable
                columns={["Payment", "User", "Mode", "Amount", "Provider", "Status", "Created"]}
                rows={paymentsResult.data}
                renderRow={(payment) => (
                  <tr key={payment.id}>
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{payment.id}</td>
                    <td className="px-4 py-3 text-slate-700">{payment.userId}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">{payment.readingModeId}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">{formatCurrency(payment.amount, payment.currency)}</td>
                    <td className="px-4 py-3 text-slate-700">{payment.provider}</td>
                    <td className="px-4 py-3"><StatusBadge label={payment.status} tone={toneForStatus(payment.status)} /></td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">{new Date(payment.createdAt).toLocaleDateString("ru-RU")}</td>
                  </tr>
                )}
              />
            ) : (
              <EmptyState title="No payment records" description="Change the payment status filter." />
            )
          ) : (
            <ErrorBlock error={paymentsResult.error} />
          )}
        </SectionCard>

        <SectionCard title="Payout Records" description="Payout rows are placeholders until backend balance ownership is implemented.">
          {payoutsResult.ok ? (
            payoutsResult.data.length > 0 ? (
              <DataTable
                columns={["Payout", "Amount", "Status", "Requested", "Paid"]}
                rows={payoutsResult.data}
                renderRow={(payout) => (
                  <tr key={payout.id}>
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{payout.id}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">{formatCurrency(payout.amount, payout.currency)}</td>
                    <td className="px-4 py-3"><StatusBadge label={payout.status} tone={toneForStatus(payout.status)} /></td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">{new Date(payout.requestedAt).toLocaleDateString("ru-RU")}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">{payout.paidAt ? new Date(payout.paidAt).toLocaleDateString("ru-RU") : "n/a"}</td>
                  </tr>
                )}
              />
            ) : (
              <EmptyState title="No payout records" description="Change the payout status filter." />
            )
          ) : (
            <ErrorBlock error={payoutsResult.error} />
          )}
        </SectionCard>
      </div>
    </DashboardShell>
  );
}
