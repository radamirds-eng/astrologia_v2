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
          Manual payment: `POST /api/payments/manual/create` → `POST /api/payments/manual/complete`.
        </p>
        <p className="mt-3">
          Провайдер `manual_mock` только для пилота. Реальные выплаты и acquiring — в PAYMENT-PROVIDER-01.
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
        Для реальных финансов backend хранит payments, finance ledger, payout requests и creator balance.
      </p>
      <p className="mt-3">
        Включите `NEXT_PUBLIC_DATA_SOURCE=api` и завершите manual payment для заказа с `pending_payment`.
      </p>
    </div>
  );
}
