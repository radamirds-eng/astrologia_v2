import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import type { AnalyticsEventRow } from "../../mockAnalyticsData";

type AnalyticsEventStreamProps = {
  events: AnalyticsEventRow[];
};

function eventTone(eventType: string): "good" | "warning" | "muted" {
  if (eventType === "payment_completed" || eventType === "report_generated") {
    return "good";
  }

  if (eventType === "payment_started" || eventType === "form_submit") {
    return "warning";
  }

  return "muted";
}

export function AnalyticsEventStream({ events }: AnalyticsEventStreamProps) {
  return (
    <SectionCard title="Последние действия пользователей" description="Демо-поток событий без реальных персональных данных.">
      <ul className="space-y-2">
        {events.map((event) => (
          <li
            key={event.id}
            className="flex flex-col gap-2 rounded-md border border-line bg-panel px-3 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-ink">
                {event.userName} · {event.action}
              </p>
              {event.product ? <p className="mt-0.5 text-xs text-slate-500">{event.product}</p> : null}
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge label={event.eventType} tone={eventTone(event.eventType)} />
              <span className="text-xs text-slate-500">{event.timeLabel}</span>
            </div>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
