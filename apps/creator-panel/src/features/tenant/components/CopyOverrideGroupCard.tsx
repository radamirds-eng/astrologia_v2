"use client";

import { useState } from "react";
import { DEFAULT_TENANT_RUNTIME_CONFIG, type TenantCopyOverrides, type TenantRuntimeConfig } from "@astro/api-contracts";
import type { CopyOverrideFieldGroup } from "../copyOverrideFields";
import { Field, TextAreaField } from "./formFields";

type CopyOverrideGroupCardProps = {
  group: CopyOverrideFieldGroup;
  config: TenantRuntimeConfig;
  defaultOpen?: boolean;
  onUpdateCopyOverride: (group: keyof TenantCopyOverrides, field: string, value: string) => void;
  onClearGroup: (groups: (keyof TenantCopyOverrides)[]) => void;
};

function getOverrideValue(
  config: TenantRuntimeConfig,
  group: keyof TenantCopyOverrides,
  field: string
): string {
  const section = config.copyOverrides?.[group];
  if (!section || typeof section !== "object") {
    return "";
  }

  const value = (section as Record<string, string | undefined>)[field];
  return value ?? "";
}

function getDefaultHint(group: keyof TenantCopyOverrides, field: string): string | undefined {
  const section = DEFAULT_TENANT_RUNTIME_CONFIG.copyOverrides?.[group];
  if (!section || typeof section !== "object") {
    return undefined;
  }

  const value = (section as Record<string, string | undefined>)[field];
  return value ? `По умолчанию: ${value}` : undefined;
}

export function CopyOverrideGroupCard({
  group,
  config,
  defaultOpen = false,
  onUpdateCopyOverride,
  onClearGroup
}: CopyOverrideGroupCardProps) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div className="rounded-lg border border-line bg-panel p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <h3 className="text-sm font-semibold text-ink">{group.title}</h3>
          <p className="mt-1 text-xs text-slate-500">{group.screenHint}</p>
          <p className="mt-2 text-sm text-slate-600">{group.description}</p>
        </div>
        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="shrink-0 rounded-md border border-line bg-white px-3 py-1.5 text-sm font-medium text-ink"
        >
          {open ? "Свернуть" : "Редактировать"}
        </button>
      </div>

      {open ? (
        <div className="mt-4 space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {group.fields.map((fieldDef) => {
              const value = getOverrideValue(config, fieldDef.group, fieldDef.field);
              const hint = getDefaultHint(fieldDef.group, fieldDef.field);
              const isLong =
                fieldDef.field.includes("Body") ||
                fieldDef.field.includes("Subtitle") ||
                fieldDef.field === "birthHint";

              if (isLong) {
                return (
                  <div key={`${fieldDef.group}.${fieldDef.field}`} className="md:col-span-2">
                    <TextAreaField
                      label={fieldDef.label}
                      value={value}
                      onChange={(nextValue) => onUpdateCopyOverride(fieldDef.group, fieldDef.field, nextValue)}
                      hint={hint}
                    />
                  </div>
                );
              }

              return (
                <Field
                  key={`${fieldDef.group}.${fieldDef.field}`}
                  label={fieldDef.label}
                  value={value}
                  onChange={(nextValue) => onUpdateCopyOverride(fieldDef.group, fieldDef.field, nextValue)}
                  hint={hint}
                />
              );
            })}
          </div>
          <button
            type="button"
            onClick={() => onClearGroup(group.resetGroups)}
            className="text-sm font-medium text-slate-600 underline-offset-2 hover:text-ink hover:underline"
          >
            Сбросить тексты группы
          </button>
        </div>
      ) : null}
    </div>
  );
}
