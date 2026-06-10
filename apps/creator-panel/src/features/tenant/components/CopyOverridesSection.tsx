import type { TenantCopyOverrides, TenantRuntimeConfig } from "@astro/api-contracts";
import { COPY_OVERRIDE_FIELD_GROUPS } from "../copyOverrideFields";
import { CopyOverrideGroupCard } from "./CopyOverrideGroupCard";

type CopyOverridesSectionProps = {
  config: TenantRuntimeConfig;
  onUpdateCopyOverride: (
    group: keyof TenantCopyOverrides,
    field: string,
    value: string
  ) => void;
  onClearGroup: (groups: (keyof TenantCopyOverrides)[]) => void;
};

export function CopyOverridesSection({ config, onUpdateCopyOverride, onClearGroup }: CopyOverridesSectionProps) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-slate-600">
        Пустое поле использует текст выбранного дизайна или базовый текст приложения. Вы можете переопределить только
        нужные фразы — остальные подтянутся автоматически.
      </p>
      {COPY_OVERRIDE_FIELD_GROUPS.map((group, index) => (
        <CopyOverrideGroupCard
          key={group.title}
          group={group}
          config={config}
          defaultOpen={index === 0}
          onUpdateCopyOverride={onUpdateCopyOverride}
          onClearGroup={onClearGroup}
        />
      ))}
    </div>
  );
}
