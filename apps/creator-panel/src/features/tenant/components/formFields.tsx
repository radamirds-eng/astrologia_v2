export const fieldClassName = "w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink";
export const labelClassName = "mb-1 block text-sm text-slate-500";

export function Field({
  label,
  value,
  onChange,
  type = "text",
  hint
}: {
  label: string;
  value: string | number | boolean;
  onChange: (value: string) => void;
  type?: "text" | "number" | "checkbox" | "url";
  hint?: string;
}) {
  if (type === "checkbox") {
    return (
      <label className="flex items-center gap-2 text-sm text-ink">
        <input
          type="checkbox"
          checked={Boolean(value)}
          onChange={(event) => onChange(event.target.checked ? "true" : "false")}
          className="rounded border-line"
        />
        {label}
      </label>
    );
  }

  return (
    <label className="block">
      <span className={labelClassName}>{label}</span>
      <input
        type={type === "number" ? "number" : "text"}
        value={String(value)}
        onChange={(event) => onChange(event.target.value)}
        className={fieldClassName}
      />
      {hint ? <span className="mt-1 block text-xs text-slate-400">{hint}</span> : null}
    </label>
  );
}

export function TextAreaField({
  label,
  value,
  onChange,
  rows = 3,
  hint
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className={labelClassName}>{label}</span>
      <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={rows} className={fieldClassName} />
      {hint ? <span className="mt-1 block text-xs text-slate-400">{hint}</span> : null}
    </label>
  );
}
