"use client";

import { useState } from "react";
import { SectionCard } from "@/components/SectionCard";

export function AnalyticsExportPlaceholder() {
  const [status, setStatus] = useState<string | null>(null);

  function handleExportClick() {
    setStatus("Экспорт будет доступен после подключения backend.");
  }

  return (
    <SectionCard title="Экспорт" description="Заглушка экспорта аналитики. CSV не генерируется в demo-режиме.">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600">
          После подключения backend можно будет выгружать события и агрегаты в CSV.
        </p>
        <button
          type="button"
          onClick={handleExportClick}
          className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-panel"
        >
          Экспорт CSV
        </button>
      </div>
      {status ? <p className="mt-3 text-sm text-amber-700">{status}</p> : null}
    </SectionCard>
  );
}
