"use client";

import { useState } from "react";
import type { ProductType, TenantCurrency, TenantProductConfig } from "@astro/api-contracts";
import { StatusBadge } from "@/components/StatusBadge";
import { Field, TextAreaField, fieldClassName, labelClassName } from "./formFields";

const currencies: TenantCurrency[] = ["RUB", "EUR", "USD"];

type ProductEditorCardProps = {
  product: TenantProductConfig;
  onUpdateProduct: (productType: ProductType, field: keyof TenantProductConfig, value: string | number | boolean | string[]) => void;
};

export function ProductEditorCard({ product, onUpdateProduct }: ProductEditorCardProps) {
  const [detailsOpen, setDetailsOpen] = useState(false);

  return (
    <div className="rounded-lg border border-line bg-panel p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold text-ink">{product.displayTitle}</h3>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StatusBadge label={product.productType} tone="muted" />
            <StatusBadge label={product.enabled ? "Включён" : "Отключён"} tone={product.enabled ? "good" : "warning"} />
            <span className="text-sm text-slate-600">
              {product.priceLabel} · {product.currency}
            </span>
            {product.badge ? <span className="rounded-full bg-white px-2 py-0.5 text-xs text-ink">{product.badge}</span> : null}
          </div>
          <p className="mt-2 text-sm text-slate-500">{product.shortDescription}</p>
        </div>
        <Field
          label="Включён"
          value={product.enabled}
          type="checkbox"
          onChange={(value) => onUpdateProduct(product.productType, "enabled", value === "true")}
        />
      </div>

      <button
        type="button"
        onClick={() => setDetailsOpen((current) => !current)}
        className="mt-4 text-sm font-medium text-ink underline-offset-2 hover:underline"
      >
        {detailsOpen ? "Скрыть детали" : "Редактировать детали"}
      </button>

      {detailsOpen ? (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label="Порядок сортировки" value={product.sortOrder} type="number" onChange={(value) => onUpdateProduct(product.productType, "sortOrder", Number(value) || 0)} />
          <Field label="Название на витрине" value={product.displayTitle} onChange={(value) => onUpdateProduct(product.productType, "displayTitle", value)} />
          <Field label="Короткое название" value={product.shortTitle ?? ""} onChange={(value) => onUpdateProduct(product.productType, "shortTitle", value)} />
          <Field label="Сумма цены" value={product.priceAmount} type="number" onChange={(value) => onUpdateProduct(product.productType, "priceAmount", Number(value) || 0)} />
          <Field label="Подпись цены" value={product.priceLabel} onChange={(value) => onUpdateProduct(product.productType, "priceLabel", value)} />
          <label className="block">
            <span className={labelClassName}>Валюта</span>
            <select
              value={product.currency}
              onChange={(event) => onUpdateProduct(product.productType, "currency", event.target.value)}
              className={fieldClassName}
            >
              {currencies.map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </select>
          </label>
          <Field label="Бейдж" value={product.badge ?? ""} onChange={(value) => onUpdateProduct(product.productType, "badge", value)} />
          <Field label="Кнопка на карточке" value={product.cardCtaLabel} onChange={(value) => onUpdateProduct(product.productType, "cardCtaLabel", value)} />
          <Field label="Кнопка на странице продукта" value={product.detailCtaLabel} onChange={(value) => onUpdateProduct(product.productType, "detailCtaLabel", value)} />
          <Field
            label="Кнопка подтверждения"
            value={product.confirmationCtaLabel ?? ""}
            onChange={(value) => onUpdateProduct(product.productType, "confirmationCtaLabel", value)}
          />
          <div className="md:col-span-2">
            <TextAreaField label="Краткое описание" value={product.shortDescription} onChange={(value) => onUpdateProduct(product.productType, "shortDescription", value)} />
          </div>
          <div className="md:col-span-2">
            <TextAreaField label="Полное описание" value={product.fullDescription} onChange={(value) => onUpdateProduct(product.productType, "fullDescription", value)} />
          </div>
          <div className="md:col-span-2">
            <TextAreaField
              label="Что входит (по одному пункту на строку)"
              value={product.includes.join("\n")}
              rows={5}
              onChange={(value) =>
                onUpdateProduct(
                  product.productType,
                  "includes",
                  value
                    .split("\n")
                    .map((item) => item.trim())
                    .filter(Boolean)
                )
              }
            />
          </div>
          <div className="md:col-span-2">
            <TextAreaField
              label="Как это работает"
              value={product.howItWorks}
              rows={4}
              onChange={(value) => onUpdateProduct(product.productType, "howItWorks", value)}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
}
