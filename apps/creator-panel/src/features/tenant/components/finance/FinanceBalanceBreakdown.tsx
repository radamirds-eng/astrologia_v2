import { SectionCard } from "@/components/SectionCard";
import type { FinanceBalanceLine } from "../../mockFinanceData";

type FinanceBalanceBreakdownProps = {
  lines: FinanceBalanceLine[];
};

export function FinanceBalanceBreakdown({ lines }: FinanceBalanceBreakdownProps) {
  return (
    <SectionCard
      title="Баланс креатора"
      description="Демо-разбивка будущего баланса. Реальные расчёты появятся после подключения backend."
    >
      <ul className="space-y-2">
        {lines.map((line) => (
          <li
            key={line.id}
            className="flex flex-wrap items-center justify-between gap-2 rounded-md bg-panel px-3 py-2 text-sm"
          >
            <span className="text-slate-700">{line.label}</span>
            <span
              className={`font-medium ${
                line.tone === "positive"
                  ? "text-emerald-700"
                  : line.tone === "negative"
                    ? "text-rose-700"
                    : "text-ink"
              }`}
            >
              {line.value}
            </span>
          </li>
        ))}
      </ul>
    </SectionCard>
  );
}
