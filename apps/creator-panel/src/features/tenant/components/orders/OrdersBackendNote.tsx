type OrdersBackendNoteProps = {
  dataSource: "demo" | "api" | "api-fallback";
};

export function OrdersBackendNote({ dataSource }: OrdersBackendNoteProps) {
  if (dataSource === "api") {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-900">
        <p className="font-medium">Заказы из backend (API mode)</p>
        <p className="mt-2">
          Данные загружаются из `GET /api/creator/orders` после успешной генерации через `POST /api/generate`.
          Оплата: manual payment через `POST /api/payments/manual/create` и `/complete`.
        </p>
      </div>
    );
  }

  if (dataSource === "api-fallback") {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900">
        <p className="font-medium">Fallback на demo-данные</p>
        <p className="mt-2">
          Backend orders недоступен — показаны локальные demo-данные. Включите `NEXT_PUBLIC_DATA_SOURCE=api` для
          backend-режима.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900">
      <p className="font-medium">Demo mode — frontend mock snapshot</p>
      <p className="mt-2">
        Для реальных заказов backend хранит orders, generation runs и delivery status. Оплаты пока placeholder.
      </p>
      <p className="mt-3">
        Включите `NEXT_PUBLIC_DATA_SOURCE=api` для Creator Panel и выполните генерацию в Mini App API mode.
      </p>
    </div>
  );
}
