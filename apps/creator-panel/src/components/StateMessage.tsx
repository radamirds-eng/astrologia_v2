import type { ReactNode } from "react";

type StateMessageProps = {
  title: string;
  description: string;
  children?: ReactNode;
  tone?: "neutral" | "warning" | "danger";
};

const toneClasses = {
  neutral: "border-line bg-white text-slate-600",
  warning: "border-amber-200 bg-amber-50 text-amber-800",
  danger: "border-rose-200 bg-rose-50 text-rose-800"
};

export function StateMessage({ title, description, children, tone = "neutral" }: StateMessageProps) {
  return (
    <div className={`rounded-lg border p-4 ${toneClasses[tone]}`}>
      <p className="font-medium">{title}</p>
      <p className="mt-1 text-sm">{description}</p>
      {children ? <div className="mt-3">{children}</div> : null}
    </div>
  );
}
