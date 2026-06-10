const backendEvents = [
  "app_open",
  "product_view",
  "form_start",
  "form_submit",
  "report_generated",
  "payment_started",
  "payment_completed"
] as const;

type AnalyticsBackendNoteProps = {
  dataSource: "demo" | "api" | "api-fallback";
};

export function AnalyticsBackendNote({ dataSource }: AnalyticsBackendNoteProps) {
  if (dataSource === "api") {
    return (
      <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-4 text-sm text-emerald-900">
        <p className="font-medium">Аналитика из backend (API mode)</p>
        <p className="mt-2">
          Данные загружаются из `GET /api/creator/analytics/*` по событиям Mini App. Источники трафика и
          event stream пока недоступны в API-режиме.
        </p>
      </div>
    );
  }

  if (dataSource === "api-fallback") {
    return (
      <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900">
        <p className="font-medium">Fallback на demo-данные</p>
        <p className="mt-2">
          Backend analytics недоступен — показаны локальные demo-данные. Mini App события принимаются через
          `POST /api/analytics/events` при `NEXT_PUBLIC_ANALYTICS_SOURCE=api`.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 px-4 py-4 text-sm text-amber-900">
      <p className="font-medium">Demo mode — frontend mock snapshot</p>
      <p className="mt-2">Backend принимает события Mini App:</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {backendEvents.map((event) => (
          <li key={event} className="rounded-full border border-amber-200 bg-white px-2.5 py-1 text-xs font-medium">
            {event}
          </li>
        ))}
      </ul>
      <p className="mt-3">
        Включите `NEXT_PUBLIC_DATA_SOURCE=api` для Creator Panel и `NEXT_PUBLIC_ANALYTICS_SOURCE=api` для Mini App.
      </p>
    </div>
  );
}
