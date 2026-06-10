"use client";

import { useEffect, useMemo, useState } from "react";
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
import { BuilderActionBar, type DraftStatus } from "./components/BuilderActionBar";
import { BuilderSectionNav } from "./components/BuilderSectionNav";
import { CopyOverridesSection } from "./components/CopyOverridesSection";
import { DesignCardPicker, openPreviewWithDesign } from "./components/DesignCardPicker";
import { Field, TextAreaField, fieldClassName, labelClassName } from "./components/formFields";
import { ProductEditorCard } from "./components/ProductEditorCard";
import { ProductValidationHints } from "./components/ProductValidationHints";
import { SettingsPreviewSection } from "./components/SettingsPreviewSection";
import { SetupValidationPanel } from "./components/SetupValidationPanel";
import { buildProductsGlobalValidation } from "./productValidation";
import { getPublishErrorMessage, isCreatorTenantApiError } from "@/features/api/errors";
import { buildMiniAppPreviewUrl } from "./previewLink";
import {
  loadTenantDraftForEditor,
  publishTenantDraft,
  saveTenantDraftForEditor,
  usesCreatorApiTenantSource
} from "./tenantDraftService";
import { clearTenantConfigDraft, loadTenantConfigDraft } from "./tenantStorage";

const currencies: TenantCurrency[] = ["RUB", "EUR", "USD"];
const providerStatuses = ["not_configured", "pending", "active"] as const;

const providerStatusLabels: Record<(typeof providerStatuses)[number], string> = {
  not_configured: "Не настроен",
  pending: "Ожидает",
  active: "Активен"
};

type TenantSettingsFormProps = {
  creatorDisplayName: string;
  sessionPermissions?: string[];
  canPublish?: boolean;
};

function serializeConfig(config: TenantRuntimeConfig) {
  return JSON.stringify(config);
}

function withCreatorName(config: TenantRuntimeConfig, creatorDisplayName: string): TenantRuntimeConfig {
  return {
    ...config,
    brand: {
      ...config.brand,
      creatorDisplayName: config.brand.creatorDisplayName || creatorDisplayName
    }
  };
}

export function TenantSettingsForm({ creatorDisplayName, sessionPermissions, canPublish = true }: TenantSettingsFormProps) {
  const usesApiMode = usesCreatorApiTenantSource();
  const [config, setConfig] = useState<TenantRuntimeConfig>(DEFAULT_TENANT_RUNTIME_CONFIG);
  const [savedSnapshot, setSavedSnapshot] = useState<string | null>(null);
  const [lastAction, setLastAction] = useState<"saved" | "reset" | "published" | null>(null);
  const [publishedAt, setPublishedAt] = useState<string | null>(null);
  const [isHydrated, setIsHydrated] = useState(false);
  const [isLoading, setIsLoading] = useState(usesApiMode);
  const [isSaving, setIsSaving] = useState(false);
  const [isPublishing, setIsPublishing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [publishError, setPublishError] = useState<string | null>(null);

  useEffect(() => {
    if (!usesApiMode) {
      const draft = withCreatorName(loadTenantConfigDraft(), creatorDisplayName);
      setConfig(draft);
      setSavedSnapshot(serializeConfig(draft));
      setIsHydrated(true);
      return;
    }

    let cancelled = false;

    async function loadDraftFromBackend() {
      setIsLoading(true);
      setLoadError(null);

      try {
        const result = await loadTenantDraftForEditor();
        if (cancelled) {
          return;
        }

        const draft = withCreatorName(result.config, creatorDisplayName);
        setConfig(draft);
        setSavedSnapshot(serializeConfig(draft));
        setPublishedAt(result.publishedAt);
        setIsHydrated(true);
      } catch (error) {
        if (cancelled) {
          return;
        }

        setLoadError(
          isCreatorTenantApiError(error) ? error.userMessage : "Не удалось загрузить настройки приложения."
        );
        setIsHydrated(true);
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    }

    void loadDraftFromBackend();

    return () => {
      cancelled = true;
    };
  }, [creatorDisplayName, usesApiMode]);

  const isDirty = isHydrated && savedSnapshot !== null && serializeConfig(config) !== savedSnapshot;

  const draftStatus: DraftStatus = useMemo(() => {
    if (isDirty) return "dirty";
    if (lastAction === "published") return "published";
    if (lastAction === "saved") return "saved";
    if (lastAction === "reset") return "reset";
    return "saved";
  }, [isDirty, lastAction]);

  function updateConfig(updater: (current: TenantRuntimeConfig) => TenantRuntimeConfig) {
    setConfig((current) => updater(current));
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

  function clearCopyOverrideGroup(groups: (keyof TenantCopyOverrides)[]) {
    updateConfig((current) => {
      const existingOverrides = { ...current.copyOverrides };

      for (const group of groups) {
        delete existingOverrides[group];
      }

      const nextOverrides = Object.keys(existingOverrides).length > 0 ? existingOverrides : undefined;

      return {
        ...current,
        copyOverrides: nextOverrides
      };
    });
  }

  async function handleSaveDraft() {
    setSaveError(null);
    setIsSaving(true);

    const nextConfig = {
      ...config,
      brand: { ...config.brand, creatorDisplayName: config.brand.creatorDisplayName || creatorDisplayName },
      updatedAt: new Date().toISOString()
    };

    try {
      const saved = await saveTenantDraftForEditor(nextConfig);
      const normalized = withCreatorName(saved, creatorDisplayName);
      setConfig(normalized);
      setSavedSnapshot(serializeConfig(normalized));
      setLastAction("saved");
    } catch (error) {
      setSaveError(isCreatorTenantApiError(error) ? error.userMessage : "Не удалось сохранить черновик.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handlePublish() {
    setPublishError(null);
    setIsPublishing(true);

    try {
      const result = await publishTenantDraft();
      const normalized = withCreatorName(result.config, creatorDisplayName);
      setConfig(normalized);
      setSavedSnapshot(serializeConfig(normalized));
      setPublishedAt(result.publishedAt);
      setLastAction("published");
    } catch (error) {
      setPublishError(getPublishErrorMessage(error));
    } finally {
      setIsPublishing(false);
    }
  }

  function handleReset() {
    clearTenantConfigDraft();
    const nextConfig = withCreatorName(DEFAULT_TENANT_RUNTIME_CONFIG, creatorDisplayName);
    setConfig(nextConfig);
    setSavedSnapshot(serializeConfig(nextConfig));
    setLastAction("reset");
  }

  async function handleCopyJson() {
    await navigator.clipboard.writeText(JSON.stringify(config, null, 2));
  }

  function handleOpenPreview() {
    const previewUrl = buildMiniAppPreviewUrl(config);
    window.open(previewUrl, "_blank", "noopener,noreferrer");
  }

  function handlePreviewDesign(designId: string) {
    const previewConfig =
      config.design.activeDesignId === designId
        ? config
        : {
            ...config,
            design: { ...config.design, activeDesignId: designId }
          };
    openPreviewWithDesign(previewConfig, designId);
  }

  const sortedProducts = [...config.products].sort((left, right) => left.sortOrder - right.sortOrder);

  if (isLoading) {
    return (
      <div className="rounded-lg border border-line bg-panel px-5 py-8 text-sm text-slate-600">
        Загрузка настроек приложения…
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {loadError ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{loadError}</div>
      ) : null}
      {saveError ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{saveError}</div>
      ) : null}
      {publishError ? (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{publishError}</div>
      ) : null}
      <BuilderSectionNav />
      <BuilderActionBar
        config={config}
        draftStatus={draftStatus}
        usesApiMode={usesApiMode}
        publishedAt={publishedAt}
        canPublish={canPublish}
        isSaving={isSaving}
        isPublishing={isPublishing}
        onSaveDraft={handleSaveDraft}
        onPublish={handlePublish}
        onReset={handleReset}
        onCopyJson={handleCopyJson}
        onOpenPreview={handleOpenPreview}
      />
      <SetupValidationPanel config={config} />

      <div id="brand" className="scroll-mt-28">
        <SectionCard title="Бренд" description="Название, приветствие и основные тексты приложения.">
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Имя креатора" value={config.brand.creatorDisplayName} onChange={(value) => updateBrand("creatorDisplayName", value)} />
            <Field label="Название бренда" value={config.brand.brandName} onChange={(value) => updateBrand("brandName", value)} />
            <Field label="Название приложения" value={config.brand.appName} onChange={(value) => updateBrand("appName", value)} />
            <Field label="Слоган" value={config.brand.tagline} onChange={(value) => updateBrand("tagline", value)} />
            <Field label="Заголовок приветствия" value={config.brand.welcomeTitle} onChange={(value) => updateBrand("welcomeTitle", value)} />
            <Field label="Подзаголовок приветствия" value={config.brand.welcomeSubtitle} onChange={(value) => updateBrand("welcomeSubtitle", value)} />
            <Field label="Заголовок hero-блока" value={config.brand.heroTitle} onChange={(value) => updateBrand("heroTitle", value)} />
            <Field label="Подзаголовок hero-блока" value={config.brand.heroSubtitle} onChange={(value) => updateBrand("heroSubtitle", value)} />
          </div>
        </SectionCard>
      </div>

      <div id="design" className="scroll-mt-28">
        <SectionCard
          title="Дизайн"
          description="Выберите визуальный стиль приложения. Дизайн меняет цвета, карточки, кнопки, навигацию и общий визуальный характер Mini App."
        >
          <DesignCardPicker
            config={config}
            onSelectDesign={(designId) => updateDesign("activeDesignId", designId)}
            onPreviewDesign={handlePreviewDesign}
          />
          <div className="mt-4">
            <Field
              label="Разрешить override превью"
              value={config.design.allowPreviewOverride}
              type="checkbox"
              onChange={(value) => updateDesign("allowPreviewOverride", value === "true")}
            />
          </div>
        </SectionCard>
      </div>

      <div id="preview" className="scroll-mt-28">
        <SectionCard title="Превью" description="Быстрый доступ к preview-ссылкам с текущим черновиком.">
          <SettingsPreviewSection config={config} onOpenPreview={handleOpenPreview} />
        </SectionCard>
      </div>

      <div id="copy" className="scroll-mt-28">
        <SectionCard
          title="Тексты"
          description="Пустое поле использует текст выбранного дизайна или базовый текст приложения."
        >
          <CopyOverridesSection
            config={config}
            onUpdateCopyOverride={updateCopyOverride}
            onClearGroup={clearCopyOverrideGroup}
          />
        </SectionCard>
      </div>

      <div id="products" className="scroll-mt-28">
        <SectionCard
          title="Продукты и цены"
          description="Эти настройки меняют витрину Mini App: названия, цены, описания, CTA и список того, что входит в разбор. Реальные покупки будут подключены позже через backend."
        >
          <ProductValidationHints hints={buildProductsGlobalValidation(config.products)} />
          <div className="mt-4 space-y-4">
            {sortedProducts.map((product, index) => (
              <ProductEditorCard
                key={product.productType}
                product={product}
                defaultOpen={index === 0}
                onUpdateProduct={updateProduct}
              />
            ))}
          </div>
        </SectionCard>
      </div>

      <div id="support" className="scroll-mt-28">
        <SectionCard
          title="Поддержка и юридические ссылки"
          description="Эти ссылки будут показаны пользователю в приложении и юридических разделах."
        >
          <div className="grid gap-4 md:grid-cols-2">
            <Field label="Контакт поддержки" value={config.support.supportContact} onChange={(value) => updateSupport("supportContact", value)} />
            <Field label="Telegram bot username" value={config.support.telegramBotUsername ?? ""} onChange={(value) => updateSupport("telegramBotUsername", value)} />
            <Field label="Ссылка на политику конфиденциальности" value={config.support.privacyUrl ?? ""} type="url" onChange={(value) => updateSupport("privacyUrl", value)} />
            <Field label="Ссылка на условия использования" value={config.support.termsUrl ?? ""} type="url" onChange={(value) => updateSupport("termsUrl", value)} />
            <Field label="Ссылка на правила возврата" value={config.support.refundPolicyUrl ?? ""} type="url" onChange={(value) => updateSupport("refundPolicyUrl", value)} />
          </div>
        </SectionCard>
      </div>

      <div id="payments" className="scroll-mt-28">
        <SectionCard title="Платежи — демо-заглушка">
          <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Реальные платежи не подключены. Эти поля нужны только для будущего backend/payment integration.
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="block">
              <span className={labelClassName}>Валюта</span>
              <select value={config.payments.currency} onChange={(event) => updatePayments("currency", event.target.value)} className={fieldClassName}>
                {currencies.map((currency) => (
                  <option key={currency} value={currency}>
                    {currency}
                  </option>
                ))}
              </select>
            </label>
            <Field
              label="Платежи включены"
              value={config.payments.paymentsEnabled}
              type="checkbox"
              onChange={(value) => updatePayments("paymentsEnabled", value === "true")}
            />
            <label className="block">
              <span className={labelClassName}>Статус провайдера</span>
              <select
                value={config.payments.providerStatus}
                onChange={(event) => updatePayments("providerStatus", event.target.value)}
                className={fieldClassName}
              >
                {providerStatuses.map((status) => (
                  <option key={status} value={status}>
                    {providerStatusLabels[status]}
                  </option>
                ))}
              </select>
            </label>
            <Field
              label="Пресеты пополнения (через запятую)"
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
              <TextAreaField label="Примечание провайдера" value={config.payments.providerNote} onChange={(value) => updatePayments("providerNote", value)} />
            </div>
          </div>
          <div className="mt-4 grid gap-3 md:grid-cols-3">
            {config.payments.methods.map((method, index) => (
              <div key={method.id} className="rounded-lg border border-line bg-panel p-4">
                <Field
                  label="Название метода"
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
                    label="Описание метода"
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
      </div>

      <div id="advanced" className="scroll-mt-28">
        <details className="rounded-lg border border-line bg-white shadow-sm">
          <summary className="cursor-pointer px-5 py-4 text-base font-semibold text-ink">Расширенные настройки</summary>
          <div className="border-t border-line px-5 py-5">
            <AdvancedSection
              config={config}
              usesApiMode={usesApiMode}
              onUpdateDesignId={(designId) => updateDesign("activeDesignId", designId)}
              onCopyJson={handleCopyJson}
              onReset={handleReset}
              sessionPermissions={sessionPermissions}
            />
          </div>
        </details>
      </div>
    </div>
  );
}
