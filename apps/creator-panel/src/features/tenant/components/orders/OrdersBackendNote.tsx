export function OrdersBackendNote() {
  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900">
      <p className="font-medium">Требования backend для реальных заказов</p>
      <p className="mt-2">
        Для реальных заказов backend later должен хранить orders, payments, generation runs, delivery status,
        client metadata и audit log.
      </p>
      <p className="mt-3">
        Сейчас страница показывает только frontend demo-данные без API, реальных оплат и статусов генерации.
      </p>
    </div>
  );
}
