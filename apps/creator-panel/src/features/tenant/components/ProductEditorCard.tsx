"use client";

import { useState } from "react";
import type { ProductType, TenantCurrency, TenantProductConfig } from "@astro/api-contracts";
import { StatusBadge } from "@/components/StatusBadge";
import { buildProductValidation } from "../productValidation";
import { Field, TextAreaField, fieldClassName, labelClassName } from "./formFields";
import { ProductValidationHints } from "./ProductValidationHints";

const currencies: TenantCurrency[] = ["RUB", "EUR", "USD"];

const CTA_HINT = 'Короткая фраза на кнопке. Например: "Получить бесплатно" или "Оплатить и сгенерировать".';
const PRICE_HINT = "Для бесплатного продукта используйте 0. Для платных продуктов укажите цену в выбранной валюте.";
const INCLUDES_HINT = "Каждая строка — отдельный пункт в списке.";

type ProductEditorCardProps = {
  product: TenantProductConfig;
  defaultOpen?: boolean;
  onUpdateProduct: (productType: ProductType, field: keyof TenantProductConfig, value: string | number | boolean | string[]) => void;
};

export function ProductEditorCard({ product, defaultOpen = false, onUpdateProduct }: ProductEditorCardProps) {
  const [detailsOpen, setDetailsOpen] = useState(defaultOpen);
  const validationHints = buildProductValidation(product);

  return (
    <div className="rounded-lg border border-line bg-panel p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-base font-semibold text-ink">{product.displayTitle || "Без названия"}</h3>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <StatusBadge
              label={product.enabled ? "Показан в Mini App" : "Скрыт в Mini App"}
              tone={product.enabled ? "good" : "warning"}
            />
            <span className="text-sm text-slate-600">
              {product.priceLabel} · {product.currency}
            </span>
            {product.badge ? <span className="rounded-full bg-white px-2 py-0.5 text-xs text-ink">{product.badge}</span> : null}
          </div>
          <p className="mt-2 break-all text-xs text-slate-400">
            <span className="font-medium text-slate-500">Технический ID:</span> {product.productType}
          </p>
          {product.cardCtaLabel ? (
            <p className="mt-2 text-sm text-slate-600">
              <span className="font-medium text-slate-500">CTA на карточке:</span> {product.cardCtaLabel}
            </p>
          ) : null}
          <p className="mt-2 text-sm text-slate-500">{product.shortDescription}</p>
          <ProductValidationHints hints={validationHints} />
        </div>
        <Field
          label="Включён в Mini App"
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
        {detailsOpen ? "Скрыть поля" : "Редактировать поля"}
      </button>

      {detailsOpen ? (
        <div className="mt-4 grid gap-4 md:grid-cols-2">
          <Field label="Порядок сортировки" value={product.sortOrder} type="number" onChange={(value) => onUpdateProduct(product.productType, "sortOrder", Number(value) || 0)} />
          <Field label="Название продукта" value={product.displayTitle} onChange={(value) => onUpdateProduct(product.productType, "displayTitle", value)} />
          <Field label="Короткое название" value={product.shortTitle ?? ""} onChange={(value) => onUpdateProduct(product.productType, "shortTitle", value)} />
          <Field
            label="Цена"
            value={product.priceAmount}
            type="number"
            hint={PRICE_HINT}
            onChange={(value) => onUpdateProduct(product.productType, "priceAmount", Number(value) || 0)}
          />
          <Field label="Подпись цены (как показывается)" value={product.priceLabel} onChange={(value) => onUpdateProduct(product.productType, "priceLabel", value)} />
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
          <Field label="Рекомендация / бейдж" value={product.badge ?? ""} onChange={(value) => onUpdateProduct(product.productType, "badge", value)} />
          <Field
            label="CTA на карточке"
            value={product.cardCtaLabel}
            hint={CTA_HINT}
            onChange={(value) => onUpdateProduct(product.productType, "cardCtaLabel", value)}
          />
          <Field
            label="CTA на странице продукта"
            value={product.detailCtaLabel}
            hint={CTA_HINT}
            onChange={(value) => onUpdateProduct(product.productType, "detailCtaLabel", value)}
          />
          <Field
            label="Кнопка подтверждения"
            value={product.confirmationCtaLabel ?? ""}
            hint={CTA_HINT}
            onChange={(value) => onUpdateProduct(product.productType, "confirmationCtaLabel", value)}
          />
          <div className="md:col-span-2">
            <TextAreaField label="Краткое описание" value={product.shortDescription} onChange={(value) => onUpdateProduct(product.productType, "shortDescription", value)} />
          </div>
          <div className="md:col-span-2">
            <TextAreaField label="Подробное описание" value={product.fullDescription} onChange={(value) => onUpdateProduct(product.productType, "fullDescription", value)} />
          </div>
          <div className="md:col-span-2">
            <TextAreaField
              label="Что входит в разбор"
              value={product.includes.join("\n")}
              rows={5}
              hint={INCLUDES_HINT}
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

      {product.enabled ? (
        <p className="mt-4 text-xs text-slate-500">Изменения видны в Mini App preview после сохранения локально.</p>
      ) : null}
    </div>
  );
}
