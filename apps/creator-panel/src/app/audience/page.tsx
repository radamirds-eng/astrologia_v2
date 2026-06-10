import { DashboardShell } from "@/components/DashboardShell";
import { DataTable } from "@/components/DataTable";
import { EmptyState } from "@/components/EmptyState";
import { ErrorBlock } from "@/components/ErrorBlock";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { parseDateRange } from "@/config/dateRanges";
import type { AudienceSource, AudienceStatus } from "@/config/types";
import { creatorRepository } from "@/features/dataSource";

const statusTone = (status: string) => {
  if (status === "paid") return "good";
  if (status === "inactive") return "muted";
  if (status === "new") return "warning";
  return "good" as const;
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

export default async function AudiencePage({ searchParams }: PageProps) {
  const period = parseDateRange(searchParams?.period);
  const source = parseOption<AudienceSource | "all">(searchParams?.source, ["all", "telegram", "web", "unknown"], "all");
  const status = parseOption<AudienceStatus | "all">(searchParams?.status, ["all", "new", "active", "saved_reading", "paid", "inactive"], "all");
  const query = Array.isArray(searchParams?.query) ? searchParams?.query[0] : searchParams?.query;
  const usersResult = await creatorRepository.getAudienceUsers({ period, source, status, query });

  return (
    <DashboardShell dateRange={period} requiredPermission="view_dashboard">
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-semibold text-ink">Audience</h1>
          <p className="mt-1 text-sm text-slate-500">Users and leads shell with demo data only. No CRM or messaging is implemented.</p>
        </div>
        <SectionCard title="Filters">
          <form className="grid gap-3 md:grid-cols-[1fr_180px_180px_auto]">
            <input type="hidden" name="period" value={period} />
            <input className="rounded-md border border-line px-3 py-2 text-sm" name="query" defaultValue={query} placeholder="Search name or username" />
            <select className="rounded-md border border-line px-3 py-2 text-sm" name="source" defaultValue={source}>
              {["all", "telegram", "web", "unknown"].map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <select className="rounded-md border border-line px-3 py-2 text-sm" name="status" defaultValue={status}>
              {["all", "new", "active", "saved_reading", "paid", "inactive"].map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
            <button className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-white" type="submit">Apply</button>
          </form>
        </SectionCard>

        <SectionCard title="Audience Records">
          {usersResult.ok ? (
            usersResult.data.length > 0 ? (
              <DataTable
                columns={["Name", "Source", "Contact", "Last mode", "Readings", "Saved", "Payments", "Last seen", "Status"]}
                rows={usersResult.data}
                renderRow={(user) => (
                  <tr key={user.id}>
                    <td className="whitespace-nowrap px-4 py-3 font-medium text-ink">{user.displayName ?? user.id}</td>
                    <td className="px-4 py-3 text-slate-700">{user.source}</td>
                    <td className="px-4 py-3 text-slate-700">{user.telegramUsername ?? user.contactMethod}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">{user.lastReadingModeId ?? "none"}</td>
                    <td className="px-4 py-3 text-slate-700">{user.readingsCount}</td>
                    <td className="px-4 py-3 text-slate-700">{user.savedReadingsCount}</td>
                    <td className="px-4 py-3 text-slate-700">{user.paymentCount}</td>
                    <td className="whitespace-nowrap px-4 py-3 text-slate-700">{new Date(user.lastSeenAt).toLocaleDateString("ru-RU")}</td>
                    <td className="px-4 py-3"><StatusBadge label={user.status} tone={statusTone(user.status)} /></td>
                  </tr>
                )}
              />
            ) : (
              <EmptyState title="No matching audience records" description="Change search, source, or status filters." />
            )
          ) : (
            <ErrorBlock error={usersResult.error} />
          )}
        </SectionCard>
      </div>
    </DashboardShell>
  );
}
