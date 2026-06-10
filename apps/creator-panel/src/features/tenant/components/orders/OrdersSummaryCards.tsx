import { MetricCard } from "@/components/MetricCard";
import type { OrdersKpi } from "../../mockOrdersData";

type OrdersSummaryCardsProps = {
  cards: OrdersKpi[];
};

export function OrdersSummaryCards({ cards }: OrdersSummaryCardsProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => (
        <MetricCard key={card.label} label={card.label} value={card.value} helper={card.helper} />
      ))}
    </div>
  );
}
