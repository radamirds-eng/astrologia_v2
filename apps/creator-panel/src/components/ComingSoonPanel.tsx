import { StatusBadge } from "./StatusBadge";

type ComingSoonPanelProps = {
  title: string;
  description: string;
};

export function ComingSoonPanel({ title, description }: ComingSoonPanelProps) {
  return (
    <div className="rounded-lg border border-dashed border-line bg-panel p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-ink">{title}</h3>
          <p className="mt-1 text-sm text-slate-600">{description}</p>
        </div>
        <StatusBadge label="Будет подключено позже" tone="warning" />
      </div>
    </div>
  );
}
