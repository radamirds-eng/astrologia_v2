import { getDataSource } from "@/features/api/config";
import { generateReadingViaApi } from "@/features/api/generationApi";
import { createGeneratedReport, getDraft, getReports, saveReports } from "@/features/miniapp/state";
import type { MiniAppReport } from "@/features/miniapp/types";
import { draftToGenerateRequest } from "./draftToGenerateRequest";
import { generateResponseToReport } from "./generateResponseToReport";

export async function generateReport(): Promise<MiniAppReport> {
  if (getDataSource() === "demo") {
    return createGeneratedReport();
  }

  const draft = getDraft();
  const payload = draftToGenerateRequest(draft);
  const response = await generateReadingViaApi(payload);
  const report = generateResponseToReport(response, draft);
  saveReports([report, ...getReports()]);
  return report;
}
