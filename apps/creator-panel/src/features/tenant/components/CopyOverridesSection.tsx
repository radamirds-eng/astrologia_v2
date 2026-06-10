import { DEFAULT_TENANT_RUNTIME_CONFIG, type TenantCopyOverrides, type TenantRuntimeConfig } from "@astro/api-contracts";
import { COPY_OVERRIDE_FIELD_GROUPS } from "../copyOverrideFields";
import { Field, TextAreaField } from "./formFields";

type CopyOverridesSectionProps = {
  config: TenantRuntimeConfig;
  onUpdateCopyOverride: (
    group: keyof TenantCopyOverrides,
    field: string,
    value: string
  ) => void;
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

export function CopyOverridesSection({ config, onUpdateCopyOverride }: CopyOverridesSectionProps) {
  return (
    <div className="space-y-6">
      <p className="text-sm text-slate-600">
        Измените тексты приложения без JSON. Пустое поле вернёт текст из дизайна или базового набора.
      </p>
      {COPY_OVERRIDE_FIELD_GROUPS.map((group) => (
        <div key={group.title} className="rounded-lg border border-line bg-panel p-4">
          <h3 className="mb-4 text-sm font-semibold text-ink">{group.title}</h3>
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
        </div>
      ))}
    </div>
  );
}
