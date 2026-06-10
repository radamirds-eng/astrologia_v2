import { isApiDataSource } from "@/config/env";
import { apiAnalyticsRepository } from "./analytics/apiAnalyticsRepository";
import { localAnalyticsRepository } from "./analytics/localAnalyticsRepository";
import { apiCreatorRepository } from "./creator/apiCreatorRepository";
import { localCreatorRepository } from "./creator/localCreatorRepository";
import { apiFinanceRepository } from "./finance/apiFinanceRepository";
import { localFinanceRepository } from "./finance/localFinanceRepository";
import { apiIntegrationRepository } from "./integration/apiIntegrationRepository";
import { localIntegrationRepository } from "./integration/localIntegrationRepository";

export const creatorRepository = isApiDataSource() ? apiCreatorRepository : localCreatorRepository;
export const analyticsRepository = isApiDataSource() ? apiAnalyticsRepository : localAnalyticsRepository;
export const financeRepository = isApiDataSource() ? apiFinanceRepository : localFinanceRepository;
export const integrationRepository = isApiDataSource() ? apiIntegrationRepository : localIntegrationRepository;
