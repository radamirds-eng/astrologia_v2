"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import type { DateRangeKey } from "@/config/types";
import { dateRanges } from "@/config/dateRanges";

type AnalyticsDateRangeTabsProps = {
  period: DateRangeKey;
  periodLabel: string;
};

export function AnalyticsDateRangeTabs({ period, periodLabel }: AnalyticsDateRangeTabsProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  return (
    <div className="rounded-lg border border-line bg-white p-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-ink">Период</p>
          <p className="mt-1 text-xs text-slate-500">Демо-данные · {periodLabel}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {dateRanges.map((range) => {
            const params = new URLSearchParams(searchParams.toString());
            params.set("period", range.key);
            const href = `${pathname}?${params.toString()}`;
            const isActive = period === range.key;

            return (
              <Link
                key={range.key}
                href={href}
                className={`rounded-md border px-3 py-1.5 text-sm font-medium ${
                  isActive
                    ? "border-ink bg-ink text-white"
                    : "border-line bg-panel text-ink hover:bg-white"
                }`}
              >
                {range.labelRu}
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
}
