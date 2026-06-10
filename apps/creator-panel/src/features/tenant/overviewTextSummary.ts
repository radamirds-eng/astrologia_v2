import type { TenantCopyOverrides, TenantRuntimeConfig } from "@astro/api-contracts";
import { COPY_OVERRIDE_FIELD_GROUPS } from "./copyOverrideFields";

function groupHasOverrides(
  copyOverrides: TenantCopyOverrides | undefined,
  groupKeys: (keyof TenantCopyOverrides)[]
): boolean {
  if (!copyOverrides) {
    return false;
  }

  return groupKeys.some((groupKey) => {
    const section = copyOverrides[groupKey];
    if (!section || typeof section !== "object") {
      return false;
    }

    return Object.values(section).some((value) => typeof value === "string" && value.trim().length > 0);
  });
}

export type OverviewTextSummary = {
  hasOverrides: boolean;
  groupsWithOverridesCount: number;
  totalGroups: number;
  groupTitles: string[];
};

export function buildOverviewTextSummary(config: TenantRuntimeConfig): OverviewTextSummary {
  const groupsWithOverrides = COPY_OVERRIDE_FIELD_GROUPS.filter((group) =>
    groupHasOverrides(config.copyOverrides, group.resetGroups)
  );

  return {
    hasOverrides: groupsWithOverrides.length > 0,
    groupsWithOverridesCount: groupsWithOverrides.length,
    totalGroups: COPY_OVERRIDE_FIELD_GROUPS.length,
    groupTitles: groupsWithOverrides.map((group) => group.title)
  };
}
