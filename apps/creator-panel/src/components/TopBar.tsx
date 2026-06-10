import Link from "next/link";
import type { CreatorSession, DateRangeKey } from "@/config/types";
import { AuthStatusBadge } from "./AuthStatusBadge";
import { DataSourceBadge } from "./DataSourceBadge";
import { DateRangeSelector } from "./DateRangeSelector";
import { StatusBadge } from "./StatusBadge";

type TopBarProps = {
  creatorName: string;
  dateRange: DateRangeKey;
  session: CreatorSession;
};

export function TopBar({ creatorName, dateRange, session }: TopBarProps) {
  return (
    <header className="flex flex-col gap-3 border-b border-line bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-8">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <div>
          <p className="text-xs uppercase tracking-normal text-slate-500">Панель креатора</p>
          <h1 className="text-lg font-semibold text-ink">{creatorName}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge label={`Роль: ${session.role}`} tone="muted" />
          <AuthStatusBadge session={session} />
          <DataSourceBadge />
        </div>
      </div>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
        <DateRangeSelector value={dateRange} />
        <Link className="text-sm text-slate-600 underline" href="/logout">
          Выйти
        </Link>
      </div>
    </header>
  );
}
