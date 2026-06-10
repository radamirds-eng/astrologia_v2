import { integrationStatus } from "@/config/demoData";
import { appEnv } from "@/config/env";
import { ok } from "@/features/result";
import type { IntegrationRepository } from "./integrationRepository";

export const localIntegrationRepository: IntegrationRepository = {
  async getIntegrationStatus() {
    return ok({
      ...integrationStatus,
      audienceAppUrl: appEnv.audienceAppUrl ?? integrationStatus.audienceAppUrl,
      telegramBotUsername: appEnv.telegramBotUsername ?? integrationStatus.telegramBotUsername
    });
  }
};
