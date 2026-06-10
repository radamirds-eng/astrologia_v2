import type { IntegrationStatus } from "@/config/types";
import type { DataResult } from "@/features/result";

export type IntegrationRepository = {
  getIntegrationStatus(): Promise<DataResult<IntegrationStatus>>;
};
