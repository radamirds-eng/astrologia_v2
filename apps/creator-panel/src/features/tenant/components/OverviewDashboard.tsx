"use client";

import { useEffect, useState } from "react";
import {
  DEFAULT_TENANT_RUNTIME_CONFIG,
  MINI_APP_DESIGN_CATALOG,
  type TenantRuntimeConfig
} from "@astro/api-contracts";
import { buildOverviewNextSteps } from "../overviewNextSteps";
import { buildOverviewReadiness } from "../overviewReadiness";
import { buildOverviewTextSummary } from "../overviewTextSummary";
import { loadTenantConfigDraft } from "../tenantStorage";
import { OverviewBackendNotice } from "./overview/OverviewBackendNotice";
import { OverviewDemoFunnel } from "./overview/OverviewDemoFunnel";
import { OverviewDesignSummary } from "./overview/OverviewDesignSummary";
import { OverviewNextSteps } from "./overview/OverviewNextSteps";
import { OverviewPreviewShortcuts } from "./overview/OverviewPreviewShortcuts";
import { OverviewProductsSummary } from "./overview/OverviewProductsSummary";
import { OverviewReadinessSummary } from "./overview/OverviewReadinessSummary";
import { OverviewSetupProgress } from "./overview/OverviewSetupProgress";
import { OverviewTextsSummary } from "./overview/OverviewTextsSummary";

function formatUpdatedAt(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleString("ru-RU", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

export function OverviewDashboard() {
  const [config, setConfig] = useState<TenantRuntimeConfig>(DEFAULT_TENANT_RUNTIME_CONFIG);

  useEffect(() => {
    setConfig(loadTenantConfigDraft());
  }, []);

  const readiness = buildOverviewReadiness(config);
  const nextSteps = buildOverviewNextSteps(config);
  const textSummary = buildOverviewTextSummary(config);
  const activeDesign =
    MINI_APP_DESIGN_CATALOG.find((design) => design.id === config.design.activeDesignId) ??
    MINI_APP_DESIGN_CATALOG[0];

  return (
    <div className="space-y-6">
      <OverviewReadinessSummary readiness={readiness} updatedAtLabel={formatUpdatedAt(config.updatedAt)} />
      <OverviewSetupProgress items={readiness.items} />
      <OverviewNextSteps actions={nextSteps} />

      <div className="grid gap-6 lg:grid-cols-2">
        <OverviewDesignSummary activeDesign={activeDesign} activeDesignId={config.design.activeDesignId} />
        <OverviewProductsSummary products={config.products} />
      </div>

      <OverviewTextsSummary textSummary={textSummary} />
      <OverviewPreviewShortcuts config={config} />
      <OverviewDemoFunnel />
      <OverviewBackendNotice />
    </div>
  );
}
