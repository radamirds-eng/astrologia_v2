import type {
  EndUserId,
  PaymentStatus,
  ProductType,
  ReadingStatus,
  TenantId,
} from "./shared";

export type TenantConfig = {
  tenantId: TenantId;
  displayName: string;
  botUsername?: string;
  defaultReadingMode: ProductType;
  themeId?: string;
};

export type MiniappLaunchConfig = {
  tenantId: TenantId;
  source: "telegram" | "web" | "unknown";
  telegramUserId?: string;
  startParam?: string;
};

export type BirthData = {
  birthDate: string;
  birthTime: string;
  birthPlace: string;
  timezone?: string;
};

export type ReadingRequest = {
  id: string;
  tenantId: TenantId;
  endUserId: EndUserId;
  modeId: ProductType;
  birthData: BirthData;
  status: ReadingStatus;
  createdAt: string;
  updatedAt: string;
};

export type ReadingBlock = {
  id: string;
  title: string;
  body: string;
  order: number;
};

export type ReadingResult = {
  id: string;
  requestId: string;
  tenantId: TenantId;
  endUserId: EndUserId;
  modeId: ProductType;
  title: string;
  summary?: string;
  blocks: ReadingBlock[];
  status: ReadingStatus;
  createdAt: string;
};

export type ReadingPaymentStatus = {
  readingId: string;
  status: PaymentStatus;
  amountCents?: number;
  currency?: string;
};
