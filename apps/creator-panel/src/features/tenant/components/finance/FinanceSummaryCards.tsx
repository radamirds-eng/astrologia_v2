import { MetricCard } from "@/components/MetricCard";
import type { FinanceKpi } from "../../mockFinanceData";

type FinanceSummaryCardsProps = {
  cards: FinanceKpi[];
};

export function FinanceSummaryCards({ cards }: FinanceSummaryCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <MetricCard key={card.label} label={card.label} value={card.value} helper={card.helper} />
      ))}
    </div>
  );
}
