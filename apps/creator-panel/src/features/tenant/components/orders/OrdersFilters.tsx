import { SectionCard } from "@/components/SectionCard";
import type { OrdersFilterOption } from "../../mockOrdersData";

type OrdersFiltersProps = {
  productOptions: OrdersFilterOption[];
  paymentOptions: OrdersFilterOption[];
  generationOptions: OrdersFilterOption[];
  productFilter: string;
  paymentFilter: string;
  generationFilter: string;
  onProductFilterChange: (value: string) => void;
  onPaymentFilterChange: (value: string) => void;
  onGenerationFilterChange: (value: string) => void;
};

export function OrdersFilters({
  productOptions,
  paymentOptions,
  generationOptions,
  productFilter,
  paymentFilter,
  generationFilter,
  onProductFilterChange,
  onPaymentFilterChange,
  onGenerationFilterChange
}: OrdersFiltersProps) {
  return (
    <SectionCard title="Фильтры" description="Локальная фильтрация demo-заказов без запросов к backend.">
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Продукт</span>
          <select
            value={productFilter}
            onChange={(event) => onProductFilterChange(event.target.value)}
            className="w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink"
          >
            {productOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Оплата</span>
          <select
            value={paymentFilter}
            onChange={(event) => onPaymentFilterChange(event.target.value)}
            className="w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink"
          >
            {paymentOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>

        <label className="block text-sm">
          <span className="mb-1.5 block font-medium text-ink">Генерация</span>
          <select
            value={generationFilter}
            onChange={(event) => onGenerationFilterChange(event.target.value)}
            className="w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink"
          >
            {generationOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>
    </SectionCard>
  );
}
