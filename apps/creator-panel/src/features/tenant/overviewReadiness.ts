import type { TenantRuntimeConfig } from "@astro/api-contracts";
import { buildSetupValidation, type SetupValidationItem } from "./setupValidation";

export type OverviewReadiness = {
  doneCount: number;
  totalCount: number;
  backendLaterCount: number;
  recommendedCount: number;
  items: SetupValidationItem[];
};

export function buildOverviewReadiness(config: TenantRuntimeConfig): OverviewReadiness {
  const items = buildSetupValidation(config);
  const scorableItems = items.filter((item) => item.status !== "backend_later");
  const backendLaterCount = items.filter((item) => item.status === "backend_later").length;
  const doneCount = scorableItems.filter((item) => item.status === "done").length;

  return {
    doneCount,
    totalCount: scorableItems.length,
    backendLaterCount,
    recommendedCount: scorableItems.filter((item) => item.status === "recommended").length,
    items
  };
}
