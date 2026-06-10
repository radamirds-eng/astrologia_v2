const backendEvents = [
  "app_open",
  "product_view",
  "form_start",
  "form_submit",
  "report_generated",
  "payment_started",
  "payment_completed"
] as const;

export function AnalyticsBackendNote() {
  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900">
      <p className="font-medium">Требования backend для реальной аналитики</p>
      <p className="mt-2">
        Для реальной аналитики backend later должен принимать события Mini App:
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {backendEvents.map((event) => (
          <li key={event} className="rounded-full border border-amber-200 bg-white px-2.5 py-1 text-xs font-medium">
            {event}
          </li>
        ))}
      </ul>
      <p className="mt-3">
        Сейчас страница показывает только frontend demo-данные без API, хранилища и реального event tracking.
      </p>
    </div>
  );
}
