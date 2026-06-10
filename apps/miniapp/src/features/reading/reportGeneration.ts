import { getDataSource } from "@/features/api/config";
import { generateReadingViaApi } from "@/features/api/generationApi";
import { trackEvent } from "@/features/analytics/analyticsClient";
import { createGeneratedReport, getDraft, getReports, saveReports } from "@/features/miniapp/state";
import type { MiniAppReport } from "@/features/miniapp/types";
import { draftToGenerateRequest } from "./draftToGenerateRequest";
import { generateResponseToReport } from "./generateResponseToReport";

export async function generateReport(): Promise<MiniAppReport> {
  if (getDataSource() === "demo") {
    const report = createGeneratedReport();
    trackEvent({
      eventName: "report_generated",
      productType: report.productType,
      payload: { generationId: report.id }
    });
    return report;
  }

  const draft = getDraft();
  const payload = draftToGenerateRequest(draft);
  const response = await generateReadingViaApi(payload);
  const report = generateResponseToReport(response, draft);
  saveReports([report, ...getReports()]);
  trackEvent({
    eventName: "report_generated",
    productType: draft.product_type,
    payload: { generationId: response.generation_id }
  });
  return report;
}
