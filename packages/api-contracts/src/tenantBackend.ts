import type { TenantRuntimeConfig } from "./tenantRuntime";

export type TenantStatus = "active" | "disabled";

export type TenantMetadata = {
  id: string;
  slug: string;
  status: TenantStatus;
  createdAt: string;
  updatedAt: string;
  publishedAt: string | null;
};

export type CreatorTenantResponse = {
  tenant: TenantMetadata;
};

export type TenantDraftResponse = {
  tenantId: string;
  slug: string;
  status: "draft";
  config: TenantRuntimeConfig;
  updatedAt: string;
};

export type UpdateTenantDraftRequest = {
  config: TenantRuntimeConfig;
};

export type PublishTenantResponse = {
  tenantId: string;
  slug: string;
  status: "published";
  config: TenantRuntimeConfig;
  publishedAt: string;
};

export type PublicTenantRuntimeResponse = {
  tenantId: string;
  slug: string;
  config: TenantRuntimeConfig;
  publishedAt: string;
};
