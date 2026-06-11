type FinanceBackendNoteProps = {
  dataSource: "demo" | "api" | "api-fallback";
};

export function FinanceBackendNote({ dataSource }: FinanceBackendNoteProps) {
  if (dataSource === "api") {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-900">
        <p className="font-medium">Финансы из backend (API mode)</p>
        <p className="mt-2">
          Данные загружаются из `GET /api/creator/finance/summary`, `/transactions` и `/payout-requests`.
          Paid pilot: Robokassa ResultURL → finance ledger. Dev fallback: `manual_mock` через
          `POST /api/payments/manual/create` → `/complete`.
        </p>
        <p className="mt-3">
          Выручка появляется после подтверждённой оплаты (ResultURL). SuccessURL Mini App не создаёт ledger entries.
        </p>
      </div>
    );
  }

  if (dataSource === "api-fallback") {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900">
        <p className="font-medium">Fallback на demo-данные</p>
        <p className="mt-2">
          Backend finance недоступен — показаны локальные demo-данные. Включите `NEXT_PUBLIC_DATA_SOURCE=api`
          для backend-режима.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900">
      <p className="font-medium">Demo mode — frontend mock snapshot</p>
      <p className="mt-2">
        Для реальных финансов backend хранит payments, finance ledger и payout requests.
      </p>
      <p className="mt-3">
        Включите `NEXT_PUBLIC_DATA_SOURCE=api` и завершите оплату через Robokassa checkout или manual payment.
      </p>
    </div>
  );
}
