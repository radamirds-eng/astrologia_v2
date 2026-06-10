export function OverviewBackendNotice() {
  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900">
      <p className="font-medium">Backend integration — позже</p>
      <p className="mt-2">
        Сейчас панель работает как frontend demo: настройки сохраняются локально, превью передаётся через
        tenantPreview, аналитика/финансы/заказы показывают mock-данные. Backend integration будет подключён после
        завершения основных frontend flows.
      </p>
    </div>
  );
}
