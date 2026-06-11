type OrdersBackendNoteProps = {
  dataSource: "demo" | "api" | "api-fallback";
};

export function OrdersBackendNote({ dataSource }: OrdersBackendNoteProps) {
  if (dataSource === "api") {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-900">
        <p className="font-medium">Заказы из backend (API mode)</p>
        <p className="mt-2">
          Данные загружаются из `GET /api/creator/orders`. Paid flow: Mini App checkout → Robokassa ResultURL →
          {"POST /api/checkout/{orderId}/generate"}. Free flow: `POST /api/generate` без checkout.
        </p>
        <p className="mt-3">
          Оплата подтверждается только через ResultURL (`POST /api/payments/robokassa/result`). SuccessURL не меняет
          статус заказа.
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
        Для реальных заказов backend хранит orders после checkout или generation. Demo mode не вызывает backend.
      </p>
      <p className="mt-3">
        Включите `NEXT_PUBLIC_DATA_SOURCE=api` и выполните paid checkout или free generation в Mini App API mode.
      </p>
    </div>
  );
}
