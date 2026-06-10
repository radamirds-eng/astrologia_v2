import type { GenerateResponse } from "@astro/api-contracts";
import { getGenerationResultText, isCompletedGeneration } from "@astro/api-contracts";
import { getProductById } from "@/features/miniapp/runtime";
import type { MiniAppReport, ReportFormDraft } from "@/features/miniapp/types";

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

function buildSections(response: GenerateResponse): MiniAppReport["sections"] {
  const sections: MiniAppReport["sections"] = [];
  const text = getGenerationResultText(response);

  if (text.trim()) {
    sections.push({ title: "Ваш разбор", body: text });
  }

  const formatted = response.astro_data.formatted;
  if (formatted.planet_positions.trim()) {
    sections.push({ title: "Планеты", body: formatted.planet_positions });
  }
  if (formatted.houses.trim()) {
    sections.push({ title: "Дома", body: formatted.houses });
  }
  if (formatted.aspects.trim()) {
    sections.push({ title: "Аспекты", body: formatted.aspects });
  }
  if (formatted.additional_points.trim()) {
    sections.push({ title: "Дополнительные точки", body: formatted.additional_points });
  }

  return sections;
}

export function generateResponseToReport(response: GenerateResponse, draft: ReportFormDraft): MiniAppReport {
  const product = getProductById(response.product_type);
  const text = getGenerationResultText(response);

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
    sections: buildSections(response),
    pdfReady: Boolean(response.pdf_template_key)
  };
}
