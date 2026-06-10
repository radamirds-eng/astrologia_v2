"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_TENANT_RUNTIME_CONFIG,
  type ProductType,
  type TenantCopyOverrides,
  type TenantCurrency,
  type TenantProductConfig,
  type TenantRuntimeConfig
} from "@astro/api-contracts";
import { SectionCard } from "@/components/SectionCard";
import { AdvancedSection } from "./components/AdvancedSection";
import { AppBuilderSummary } from "./components/AppBuilderSummary";
import { CopyOverridesSection } from "./components/CopyOverridesSection";
import { DesignCardPicker, openPreviewWithDesign } from "./components/DesignCardPicker";
import { Field, TextAreaField, fieldClassName, labelClassName } from "./components/formFields";
import { ProductEditorCard } from "./components/ProductEditorCard";
import { buildMiniAppPreviewUrl } from "./previewLink";
import { clearTenantConfigDraft, loadTenantConfigDraft, saveTenantConfigDraft } from "./tenantStorage";

const currencies: TenantCurrency[] = ["RUB", "EUR", "USD"];
const providerStatuses = ["not_configured", "pending", "active"] as const;

type TenantSettingsFormProps = {
  creatorDisplayName: string;
};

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

  function updateProduct(
    productType: ProductType,
    field: keyof TenantProductConfig,
    value: string | number | boolean | string[]
  ) {
    updateConfig((current) => ({
      ...current,
      products: current.products.map((product) =>
        product.productType === productType ? { ...product, [field]: value } : product
      )
    }));
  }

  function updateCopyOverride(group: keyof TenantCopyOverrides, field: string, value: string) {
    updateConfig((current) => {
      const existingOverrides = { ...current.copyOverrides };
      const existingGroup = { ...(existingOverrides[group] ?? {}) } as Record<string, string>;

      if (value.trim()) {
        existingGroup[field] = value;
        existingOverrides[group] = existingGroup as TenantCopyOverrides[typeof group];
      } else {
        delete existingGroup[field];
        if (Object.keys(existingGroup).length === 0) {
          delete existingOverrides[group];
        } else {
          existingOverrides[group] = existingGroup as TenantCopyOverrides[typeof group];
        }
      }

      const nextOverrides = Object.keys(existingOverrides).length > 0 ? existingOverrides : undefined;

      return {
        ...current,
        copyOverrides: nextOverrides
      };
    });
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

  function handlePreviewDesign(designId: string) {
    if (config.design.activeDesignId !== designId) {
      updateDesign("activeDesignId", designId);
    }
    openPreviewWithDesign(config, designId);
    setStatusMessage(`Открыто превью с дизайном «${designId}».`);
  }

  const sortedProducts = [...config.products].sort((left, right) => left.sortOrder - right.sortOrder);

  return (
    <div className="space-y-6">
      <AppBuilderSummary
        config={config}
        statusMessage={statusMessage}
        onSaveLocally={handleSaveLocally}
        onReset={handleReset}
        onCopyJson={handleCopyJson}
        onOpenPreview={handleOpenPreview}
      />

      <SectionCard title="Бренд" description="Название, приветствие и основные тексты приложения.">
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

      <SectionCard title="Дизайн" description="Выберите визуальный стиль Mini App из 6 доступных пресетов. Превью откроется с выбранным дизайном.">
        <DesignCardPicker
          config={config}
          onSelectDesign={(designId) => updateDesign("activeDesignId", designId)}
          onPreviewDesign={handlePreviewDesign}
        />
        <div className="mt-4">
          <Field
            label="Preview override allowed"
            value={config.design.allowPreviewOverride}
            type="checkbox"
            onChange={(value) => updateDesign("allowPreviewOverride", value === "true")}
          />
        </div>
      </SectionCard>

      <SectionCard title="Тексты" description="Глобальные тексты экранов Mini App. Пустое поле использует текст дизайна или базовый набор.">
        <CopyOverridesSection config={config} onUpdateCopyOverride={updateCopyOverride} />
      </SectionCard>

      <SectionCard title="Продукты и цены" description="Все 5 canonical product types. Отключённые продукты скрываются в Mini App.">
        <div className="space-y-4">
          {sortedProducts.map((product) => (
            <ProductEditorCard key={product.productType} product={product} onUpdateProduct={updateProduct} />
          ))}
        </div>
      </SectionCard>

      <SectionCard title="Поддержка и юридические ссылки">
        <div className="grid gap-4 md:grid-cols-2">
          <Field label="Support contact" value={config.support.supportContact} onChange={(value) => updateSupport("supportContact", value)} />
          <Field label="Telegram bot username" value={config.support.telegramBotUsername ?? ""} onChange={(value) => updateSupport("telegramBotUsername", value)} />
          <Field label="Privacy URL" value={config.support.privacyUrl ?? ""} type="url" onChange={(value) => updateSupport("privacyUrl", value)} />
          <Field label="Terms URL" value={config.support.termsUrl ?? ""} type="url" onChange={(value) => updateSupport("termsUrl", value)} />
          <Field label="Refund policy URL" value={config.support.refundPolicyUrl ?? ""} type="url" onChange={(value) => updateSupport("refundPolicyUrl", value)} />
        </div>
      </SectionCard>

      <SectionCard title="Платежи (заглушка)">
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

      <SectionCard title="Расширенные настройки">
        <AdvancedSection
          config={config}
          onUpdateDesignId={(designId) => updateDesign("activeDesignId", designId)}
          onCopyJson={handleCopyJson}
          onReset={handleReset}
        />
      </SectionCard>
    </div>
  );
}
