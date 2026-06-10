"use client";

import { useState } from "react";
import { SectionCard } from "@/components/SectionCard";

export function FinanceExportPlaceholder() {
  const [status, setStatus] = useState<string | null>(null);

  function handleExportClick() {
    setStatus("Финансовый отчёт будет доступен после подключения backend.");
  }

  return (
    <SectionCard title="Финансовый отчёт" description="Заглушка экспорта. PDF/CSV не генерируются в demo-режиме.">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-600">
          После подключения backend можно будет скачать сводный финансовый отчёт за выбранный период.
        </p>
        <button
          type="button"
          onClick={handleExportClick}
          className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink hover:bg-panel"
        >
          Скачать финансовый отчёт
        </button>
      </div>
      {status ? <p className="mt-3 text-sm text-amber-700">{status}</p> : null}
    </SectionCard>
  );
}
