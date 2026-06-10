type StatusBadgeProps = {
  label: string;
  tone?: "good" | "warning" | "muted" | "danger";
};

const toneClasses = {
  good: "border-emerald-200 bg-emerald-50 text-emerald-700",
  warning: "border-amber-200 bg-amber-50 text-amber-700",
  muted: "border-slate-200 bg-slate-50 text-slate-600",
  danger: "border-rose-200 bg-rose-50 text-rose-700"
};

export function StatusBadge({ label, tone = "muted" }: StatusBadgeProps) {
  return <span className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-medium ${toneClasses[tone]}`}>{label}</span>;
}
