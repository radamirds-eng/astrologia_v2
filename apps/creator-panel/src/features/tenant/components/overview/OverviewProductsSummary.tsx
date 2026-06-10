import Link from "next/link";
import type { TenantProductConfig } from "@astro/api-contracts";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { buildProductsGlobalValidation } from "../../productValidation";

type OverviewProductsSummaryProps = {
  products: TenantProductConfig[];
};

export function OverviewProductsSummary({ products }: OverviewProductsSummaryProps) {
  const enabledProducts = products.filter((product) => product.enabled);
  const mainProductEnabled = enabledProducts.some((product) => product.productType === "main_product");
  const warnings = buildProductsGlobalValidation(products);

  return (
    <SectionCard title="Продукты" description="Сводка по активным продуктам витрины Mini App.">
      <div className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-md bg-panel px-3 py-2">
            <p className="text-xs text-slate-500">Активные продукты</p>
            <p className="mt-1 text-sm font-medium text-ink">
              {enabledProducts.length} из {products.length}
            </p>
          </div>
          <div className="rounded-md bg-panel px-3 py-2">
            <p className="text-xs text-slate-500">Основной продукт</p>
            <p className="mt-1 text-sm font-medium text-ink">{mainProductEnabled ? "Включён" : "Скрыт"}</p>
          </div>
        </div>

        {enabledProducts.length > 0 ? (
          <ul className="space-y-2">
            {enabledProducts.map((product) => (
              <li
                key={product.productType}
                className="flex flex-col gap-1 rounded-md border border-line bg-white px-3 py-2 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-ink">{product.displayTitle}</p>
                  <p className="break-all text-xs text-slate-400">{product.productType}</p>
                </div>
                <p className="text-sm text-slate-600">
                  {product.priceLabel} · {product.currency}
                </p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-sm text-slate-500">Нет активных продуктов. Включите продукты в конструкторе.</p>
        )}

        {warnings.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {warnings.map((warning) => (
              <StatusBadge key={warning.id} label={warning.label} tone="warning" />
            ))}
          </div>
        ) : (
          <StatusBadge label="Глобальные проверки продуктов пройдены" tone="good" />
        )}

        <Link
          href="/settings#products"
          className="inline-flex rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink hover:bg-panel"
        >
          Настроить продукты
        </Link>
      </div>
    </SectionCard>
  );
}
