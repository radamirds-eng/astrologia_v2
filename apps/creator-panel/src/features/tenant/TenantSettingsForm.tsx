"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_TENANT_RUNTIME_CONFIG,
  type ProductType,
  type TenantCurrency,
  type TenantRuntimeConfig
} from "@astro/api-contracts";
import { SectionCard } from "@/components/SectionCard";
import { StatusBadge } from "@/components/StatusBadge";
import { buildMiniAppPreviewUrl, REGISTERED_DESIGN_IDS } from "./previewLink";
import { clearTenantConfigDraft, loadTenantConfigDraft, saveTenantConfigDraft } from "./tenantStorage";

const currencies: TenantCurrency[] = ["RUB", "EUR", "USD"];
const providerStatuses = ["not_configured", "pending", "active"] as const;

const fieldClassName = "w-full rounded-md border border-line bg-white px-3 py-2 text-sm text-ink";
const labelClassName = "mb-1 block text-sm text-slate-500";

type TenantSettingsFormProps = {
  creatorDisplayName: string;
};

function Field({
  label,
  value,
  onChange,
  type = "text"
}: {
  label: string;
  value: string | number | boolean;
  onChange: (value: string) => void;
  type?: "text" | "number" | "checkbox" | "url";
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
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className={labelClassName}>{label}</span>
      <textarea value={value} onChange={(event) => onChange(event.target.value)} rows={3} className={fieldClassName} />
    </label>
  );
}

export function TenantSettingsForm({ creatorDisplayName }: TenantSettingsFormProps) {
  const [config, setConfig] = useState<TenantRuntimeConfig>(DEFAULT_TENANT_RUNTIME_CONFIG);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    const draft = loadTenantConfigDraft();
    setConfig({
      ...draft,
      brand: {
        ...draft.brand,
        creatorDisplayName: draft.brand.creatorDisplayName || creatorDisplayName
      }
    });
  }, [creatorDisplayName]);

  function updateConfig(updater: (current: TenantRuntimeConfig) => TenantRuntimeConfig) {
    setConfig((current) => updater(current));
    setStatusMessage(null);
  }

  function updateBrand(field: keyof TenantRuntimeConfig["brand"], value: string) {
    updateConfig((current) => ({
      ...current,
      brand: { ...current.brand, [field]: value }
    }));
  }

  function updateDesign(field: keyof TenantRuntimeConfig["design"], value: string | boolean) {
    updateConfig((current) => ({
      ...current,
      design: { ...current.design, [field]: value }
    }));
  }

  function updateSupport(field: keyof TenantRuntimeConfig["support"], value: string) {
    updateConfig((current) => ({
      ...current,
      support: { ...current.support, [field]: value }
    }));
  }

  function updatePayments(field: keyof TenantRuntimeConfig["payments"], value: string | boolean | number[]) {
    updateConfig((current) => ({
      ...current,
      payments: { ...current.payments, [field]: value }
    }));
  }

  function updateProduct(productType: ProductType, field: string, value: string | number | boolean) {
    updateConfig((current) => ({
      ...current,
      products: current.products.map((product) =>
        product.productType === productType ? { ...product, [field]: value } : product
      )
    }));
  }

  function handleSaveLocally() {
    const nextConfig = {
      ...config,
      brand: { ...config.brand, creatorDisplayName: config.brand.creatorDisplayName || creatorDisplayName },
      updatedAt: new Date().toISOString()
    };
    saveTenantConfigDraft(nextConfig);
    setConfig(nextConfig);
    setStatusMessage("Конфигурация сохранена локально (mock). Backend save не подключён.");
  }

  function handleReset() {
    clearTenantConfigDraft();
    const nextConfig = {
      ...DEFAULT_TENANT_RUNTIME_CONFIG,
      brand: {
        ...DEFAULT_TENANT_RUNTIME_CONFIG.brand,
        creatorDisplayName
      }
    };
    setConfig(nextConfig);
    setStatusMessage("Сброшено к дефолтной tenant-конфигурации.");
  }

  async function handleCopyJson() {
    await navigator.clipboard.writeText(JSON.stringify(config, null, 2));
    setStatusMessage("JSON скопирован в буфер обмена.");
  }

  function handleOpenPreview() {
    const previewUrl = buildMiniAppPreviewUrl(config);
    window.open(previewUrl, "_blank", "noopener,noreferrer");
    setStatusMessage("Открыта Mini App preview-ссылка с текущей конфигурацией.");
  }

  const sortedProducts = [...config.products].sort((left, right) => left.sortOrder - right.sortOrder);

  return (
    <div className="space-y-6">
      <SectionCard title="Mock / Local Only">
        <p className="text-sm text-slate-600">
          Это локальная демо-конфигурация tenant runtime. Сохранение в backend пока не подключено. Для cross-app preview
          используется query param <code className="rounded bg-panel px-1 py-0.5">tenantPreview</code>.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <button type="button" onClick={handleSaveLocally} className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-white">
            Save locally
          </button>
          <button type="button" onClick={handleReset} className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink">
            Reset to default
          </button>
          <button type="button" onClick={handleCopyJson} className="rounded-md border border-line bg-white px-4 py-2 text-sm font-medium text-ink">
            Copy JSON
          </button>
          <button type="button" onClick={handleOpenPreview} className="rounded-md border border-line bg-panel px-4 py-2 text-sm font-medium text-ink">
            Open Mini App Preview
          </button>
        </div>
        {statusMessage ? <p className="mt-3 text-sm text-slate-600">{statusMessage}</p> : null}
      </SectionCard>

      <SectionCard title="Brand">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Creator display name" value={config.brand.creatorDisplayName} onChange={(value) => updateBrand("creatorDisplayName", value)} />
          <Field label="Brand name" value={config.brand.brandName} onChange={(value) => updateBrand("brandName", value)} />
          <Field label="App name" value={config.brand.appName} onChange={(value) => updateBrand("appName", value)} />
          <Field label="Tagline" value={config.brand.tagline} onChange={(value) => updateBrand("tagline", value)} />
          <Field label="Welcome title" value={config.brand.welcomeTitle} onChange={(value) => updateBrand("welcomeTitle", value)} />
          <Field label="Welcome subtitle" value={config.brand.welcomeSubtitle} onChange={(value) => updateBrand("welcomeSubtitle", value)} />
          <Field label="Hero title" value={config.brand.heroTitle} onChange={(value) => updateBrand("heroTitle", value)} />
          <Field label="Hero subtitle" value={config.brand.heroSubtitle} onChange={(value) => updateBrand("heroSubtitle", value)} />
        </div>
      </SectionCard>

      <SectionCard title="Products & Prices" description="Все 5 canonical product types. Disabled products скрываются в Mini App.">
        <div className="space-y-6">
          {sortedProducts.map((product) => (
            <div key={product.productType} className="rounded-lg border border-line bg-panel p-4">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <StatusBadge label={product.productType} tone="good" />
                <StatusBadge label={product.enabled ? "enabled" : "disabled"} tone={product.enabled ? "good" : "warning"} />
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Field label="Enabled" value={product.enabled} type="checkbox" onChange={(value) => updateProduct(product.productType, "enabled", value === "true")} />
                <Field label="Sort order" value={product.sortOrder} type="number" onChange={(value) => updateProduct(product.productType, "sortOrder", Number(value) || 0)} />
                <Field label="Display title" value={product.displayTitle} onChange={(value) => updateProduct(product.productType, "displayTitle", value)} />
                <Field label="Short title" value={product.shortTitle ?? ""} onChange={(value) => updateProduct(product.productType, "shortTitle", value)} />
                <Field label="Price amount" value={product.priceAmount} type="number" onChange={(value) => updateProduct(product.productType, "priceAmount", Number(value) || 0)} />
                <Field label="Price label" value={product.priceLabel} onChange={(value) => updateProduct(product.productType, "priceLabel", value)} />
                <label className="block">
                  <span className={labelClassName}>Currency</span>
                  <select
                    value={product.currency}
                    onChange={(event) => updateProduct(product.productType, "currency", event.target.value)}
                    className={fieldClassName}
                  >
                    {currencies.map((currency) => (
                      <option key={currency} value={currency}>
                        {currency}
                      </option>
                    ))}
                  </select>
                </label>
                <Field label="Badge" value={product.badge ?? ""} onChange={(value) => updateProduct(product.productType, "badge", value)} />
                <Field label="Card CTA" value={product.cardCtaLabel} onChange={(value) => updateProduct(product.productType, "cardCtaLabel", value)} />
                <Field label="Detail CTA" value={product.detailCtaLabel} onChange={(value) => updateProduct(product.productType, "detailCtaLabel", value)} />
                <Field
                  label="Confirmation CTA"
                  value={product.confirmationCtaLabel ?? ""}
                  onChange={(value) => updateProduct(product.productType, "confirmationCtaLabel", value)}
                />
                <div className="md:col-span-2">
                  <TextAreaField label="Short description" value={product.shortDescription} onChange={(value) => updateProduct(product.productType, "shortDescription", value)} />
                </div>
                <div className="md:col-span-2">
                  <TextAreaField label="Full description" value={product.fullDescription} onChange={(value) => updateProduct(product.productType, "fullDescription", value)} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Design">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className={labelClassName}>Active design id</span>
            <select
              value={config.design.activeDesignId}
              onChange={(event) => updateDesign("activeDesignId", event.target.value)}
              className={fieldClassName}
            >
              {REGISTERED_DESIGN_IDS.map((designId) => (
                <option key={designId} value={designId}>
                  {designId}
                </option>
              ))}
            </select>
          </label>
          <Field
            label="Preview override allowed"
            value={config.design.allowPreviewOverride}
            type="checkbox"
            onChange={(value) => updateDesign("allowPreviewOverride", value === "true")}
          />
        </div>
      </SectionCard>

      <SectionCard title="Support & Legal">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Support contact" value={config.support.supportContact} onChange={(value) => updateSupport("supportContact", value)} />
          <Field label="Telegram bot username" value={config.support.telegramBotUsername ?? ""} onChange={(value) => updateSupport("telegramBotUsername", value)} />
          <Field label="Privacy URL" value={config.support.privacyUrl ?? ""} type="url" onChange={(value) => updateSupport("privacyUrl", value)} />
          <Field label="Terms URL" value={config.support.termsUrl ?? ""} type="url" onChange={(value) => updateSupport("termsUrl", value)} />
          <Field label="Refund policy URL" value={config.support.refundPolicyUrl ?? ""} type="url" onChange={(value) => updateSupport("refundPolicyUrl", value)} />
        </div>
      </SectionCard>

      <SectionCard title="Payments Placeholder">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="block">
            <span className={labelClassName}>Currency</span>
            <select value={config.payments.currency} onChange={(event) => updatePayments("currency", event.target.value)} className={fieldClassName}>
              {currencies.map((currency) => (
                <option key={currency} value={currency}>
                  {currency}
                </option>
              ))}
            </select>
          </label>
          <Field
            label="Payments enabled"
            value={config.payments.paymentsEnabled}
            type="checkbox"
            onChange={(value) => updatePayments("paymentsEnabled", value === "true")}
          />
          <label className="block">
            <span className={labelClassName}>Provider status</span>
            <select
              value={config.payments.providerStatus}
              onChange={(event) => updatePayments("providerStatus", event.target.value)}
              className={fieldClassName}
            >
              {providerStatuses.map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </label>
          <Field
            label="Top-up presets (comma-separated)"
            value={config.payments.topUpPresetAmounts.join(", ")}
            onChange={(value) =>
              updatePayments(
                "topUpPresetAmounts",
                value
                  .split(",")
                  .map((item) => Number(item.trim()))
                  .filter((item) => Number.isFinite(item))
              )
            }
          />
          <div className="md:col-span-2">
            <TextAreaField label="Provider note" value={config.payments.providerNote} onChange={(value) => updatePayments("providerNote", value)} />
          </div>
        </div>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          {config.payments.methods.map((method, index) => (
            <div key={method.id} className="rounded-lg border border-line bg-panel p-4">
              <Field
                label="Method title"
                value={method.title}
                onChange={(value) =>
                  updateConfig((current) => ({
                    ...current,
                    payments: {
                      ...current.payments,
                      methods: current.payments.methods.map((entry, entryIndex) =>
                        entryIndex === index ? { ...entry, title: value } : entry
                      )
                    }
                  }))
                }
              />
              <div className="mt-3">
                <TextAreaField
                  label="Method description"
                  value={method.description}
                  onChange={(value) =>
                    updateConfig((current) => ({
                      ...current,
                      payments: {
                        ...current.payments,
                        methods: current.payments.methods.map((entry, entryIndex) =>
                          entryIndex === index ? { ...entry, description: value } : entry
                        )
                      }
                    }))
                  }
                />
              </div>
            </div>
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Preview Link">
        <p className="text-sm text-slate-600">Текущая ссылка для открытия Mini App с этой конфигурацией:</p>
        <code className="mt-3 block overflow-x-auto rounded-lg border border-line bg-panel p-3 text-xs text-ink">
          {buildMiniAppPreviewUrl(config)}
        </code>
      </SectionCard>
    </div>
  );
}
