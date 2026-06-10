"use client";

import { useRouter, useSearchParams } from "next/navigation";
import type { DateRangeKey } from "@/config/types";
import { dateRanges } from "@/config/dateRanges";

type DateRangeSelectorProps = {
  value: DateRangeKey;
};

export function DateRangeSelector({ value }: DateRangeSelectorProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  return (
    <label className="inline-flex w-fit items-center gap-2 rounded-md border border-line bg-panel px-3 py-2 text-sm text-slate-600">
      <span className="whitespace-nowrap">Range</span>
      <select
        className="bg-transparent font-medium text-ink outline-none"
        value={value}
        onChange={(event) => {
          const params = new URLSearchParams(searchParams.toString());
          params.set("period", event.target.value);
          router.push(`?${params.toString()}`);
        }}
      >
        {dateRanges.map((range) => (
          <option key={range.key} value={range.key}>
            {range.labelShort}
          </option>
        ))}
      </select>
    </label>
  );
}
