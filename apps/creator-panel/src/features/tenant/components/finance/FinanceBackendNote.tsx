export function FinanceBackendNote() {
  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900">
      <p className="font-medium">Требования backend для реальных финансов</p>
      <p className="mt-2">
        Для реальных финансов backend later должен хранить payments, orders, refunds, platform fees, creator balance,
        payout requests и payout ledger.
      </p>
      <p className="mt-3">
        Сейчас страница показывает только frontend demo-данные без API, платёжного провайдера и реальных выплат.
      </p>
    </div>
  );
}
