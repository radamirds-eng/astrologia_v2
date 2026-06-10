import type { GenerateResponse } from "@astro/api-contracts";
import { getGenerationResultText, isCompletedGeneration } from "@astro/api-contracts";
import { getProductById } from "@/features/miniapp/runtime";
import type { MiniAppReport, ReportFormDraft } from "@/features/miniapp/types";

export const EMPTY_GENERATED_TEXT_FALLBACK =
  "Текст разбора пока недоступен. Попробуйте позже.";

const CHART_DATA_SECTION_TITLE = "Данные вашей карты";

function resolveGeneratedText(response: GenerateResponse): string {
  const text = getGenerationResultText(response).trim();
  return text || EMPTY_GENERATED_TEXT_FALLBACK;
}

function extractKeyInsight(text: string): string {
  const paragraph = text.split(/\n\n+/)[0]?.trim();
  if (!paragraph) {
    return text.trim().slice(0, 200);
  }
  if (paragraph.length > 300) {
    return `${paragraph.slice(0, 297)}...`;
  }
  return paragraph;
}

function buildChartDataBody(response: GenerateResponse): string {
  const formatted = response.astro_data.formatted;
  const parts = [
    formatted.planet_positions.trim(),
    formatted.houses.trim(),
    formatted.aspects.trim(),
    formatted.additional_points.trim()
  ].filter(Boolean);

  return parts.join("\n\n");
}

function buildSections(response: GenerateResponse, text: string): MiniAppReport["sections"] {
  const sections: MiniAppReport["sections"] = [{ title: "Ваш разбор", body: text }];

  const chartDataBody = buildChartDataBody(response);
  if (chartDataBody) {
    sections.push({ title: CHART_DATA_SECTION_TITLE, body: chartDataBody });
  }

  return sections;
}

export function generateResponseToReport(response: GenerateResponse, draft: ReportFormDraft): MiniAppReport {
  const product = getProductById(response.product_type);
  const text = resolveGeneratedText(response);

  return {
    id: response.generation_id,
    productType: response.product_type,
    title: product.title,
    createdAtLabel: "сегодня",
    status: isCompletedGeneration(response) ? "Готово" : "Ошибка",
    birthSummary: {
      name: draft.name,
      birthDate: draft.birth_date,
      birthTime: draft.birth_time,
      birthCity: draft.birth_city
    },
    keyInsight: extractKeyInsight(text),
    sections: buildSections(response, text),
    pdfReady: Boolean(response.pdf_template_key)
  };
}
