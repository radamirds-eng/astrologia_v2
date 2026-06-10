import type { CreatorAnalyticsPeriod } from "@astro/api-contracts";
import type { DateRangeKey } from "@/config/types";
import { dateRanges } from "@/config/dateRanges";
import type {
  AnalyticsFunnelStep,
  AnalyticsInsight,
  AnalyticsKpi,
  AnalyticsMockSnapshot,
  AnalyticsProductRow,
  AnalyticsTrafficRow
} from "@/features/tenant/mockAnalyticsData";
import {
  fetchAnalyticsProducts,
  fetchAnalyticsSummary,
  fetchAnalyticsTimeseries
} from "@/features/api/analyticsApi";

const PRODUCT_LABELS: Record<string, string> = {
  free: "Бесплатный разбор",
  low_ticket_personal_growth: "Личность и потенциал",
  low_ticket_money: "Деньги и карьера",
  low_ticket_relationships: "Отношения",
  main_product: "Полный персональный разбор",
  unknown: "Неизвестный продукт"
};

function formatCount(value: number) {
  return value.toLocaleString("ru-RU");
}

function formatPercent(value: number) {
  return `${value.toLocaleString("ru-RU", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
}

function toCreatorPeriod(period: DateRangeKey): CreatorAnalyticsPeriod {
  return period;
}

function pct(part: number, whole: number) {
  return whole > 0 ? (part / whole) * 100 : 0;
}

function buildFunnelFromSummary(summary: Awaited<ReturnType<typeof fetchAnalyticsSummary>>): AnalyticsFunnelStep[] {
  const visit = summary.miniAppOpens;
  const productView = summary.productViews;
  const formStart = summary.formStarts;
  const formSubmit = summary.formSubmits;
  const reportGenerated = summary.reportsGenerated;
  const payment = summary.paymentCompleted;

  return [
    {
      step: "visit",
      label: "Визит Mini App",
      count: visit,
      previousStepConversionRate: 100,
      totalConversionRate: 100
    },
    {
      step: "product_view",
      label: "Просмотр продукта",
      count: productView,
      previousStepConversionRate: pct(productView, visit),
      totalConversionRate: pct(productView, visit)
    },
    {
      step: "form_start",
      label: "Начало формы",
      count: formStart,
      previousStepConversionRate: pct(formStart, productView),
      totalConversionRate: pct(formStart, visit)
    },
    {
      step: "form_submit",
      label: "Отправка формы",
      count: formSubmit,
      previousStepConversionRate: pct(formSubmit, formStart),
      totalConversionRate: pct(formSubmit, visit)
    },
    {
      step: "report_generated",
      label: "Генерация отчёта",
      count: reportGenerated,
      previousStepConversionRate: pct(reportGenerated, formSubmit),
      totalConversionRate: pct(reportGenerated, visit)
    },
    {
      step: "payment",
      label: "Оплата",
      count: payment,
      previousStepConversionRate: pct(payment, reportGenerated),
      totalConversionRate: pct(payment, visit)
    }
  ];
}

function buildKpis(
  summary: Awaited<ReturnType<typeof fetchAnalyticsSummary>>,
  periodLabel: string
): AnalyticsKpi[] {
  return [
    { label: "Визиты", value: formatCount(summary.miniAppOpens), helper: `API · ${periodLabel}` },
    { label: "Просмотры продуктов", value: formatCount(summary.productViews), helper: `API · ${periodLabel}` },
    { label: "Начала формы", value: formatCount(summary.formStarts), helper: `API · ${periodLabel}` },
    { label: "Отправки формы", value: formatCount(summary.formSubmits), helper: `API · ${periodLabel}` },
    {
      label: "Сгенерированные отчёты",
      value: formatCount(summary.reportsGenerated),
      helper: `API · ${periodLabel}`
    },
    { label: "Оплаты", value: formatCount(summary.paymentCompleted), helper: `API · ${periodLabel}` },
    {
      label: "Конверсия в отчёт",
      value: formatPercent(summary.conversionRate),
      helper: `Отчёты / начала формы · ${periodLabel}`
    }
  ];
}

function buildProducts(
  products: Awaited<ReturnType<typeof fetchAnalyticsProducts>>
): AnalyticsProductRow[] {
  return products.products.map((product) => ({
    product: PRODUCT_LABELS[product.productType] ?? product.productType,
    views: product.productViews,
    formStarts: product.formStarts,
    generations: product.reportsGenerated,
    payments: 0,
    revenue: "—",
    conversion: formatPercent(product.conversionRate)
  }));
}

function buildTrafficPlaceholder(): AnalyticsTrafficRow[] {
  return [
    {
      source: "—",
      visits: 0,
      share: "—",
      conversion: "—"
    }
  ];
}

function buildInsights(summary: Awaited<ReturnType<typeof fetchAnalyticsSummary>>): AnalyticsInsight[] {
  const insights: AnalyticsInsight[] = [];

  if (summary.reportsGenerated > 0) {
    insights.push({
      id: "reports_generated",
      text: `За период сгенерировано ${formatCount(summary.reportsGenerated)} отчётов.`
    });
  } else {
    insights.push({
      id: "no_reports",
      text: "За выбранный период отчёты пока не генерировались."
    });
  }

  if (summary.formStarts > summary.formSubmits) {
    insights.push({
      id: "form_drop",
      text: "Есть падение между началом формы и отправкой — проверьте шаги анкеты."
    });
  }

  insights.push({
    id: "traffic_later",
    text: "Данные по источникам трафика пока недоступны в API-режиме."
  });

  return insights;
}

export async function mapBackendAnalyticsSnapshot(
  period: DateRangeKey
): Promise<AnalyticsMockSnapshot> {
  const creatorPeriod = toCreatorPeriod(period);
  const periodLabel = dateRanges.find((range) => range.key === period)?.labelRu ?? period;

  const [summary, productsResponse] = await Promise.all([
    fetchAnalyticsSummary(creatorPeriod),
    fetchAnalyticsProducts(creatorPeriod),
    fetchAnalyticsTimeseries(creatorPeriod)
  ]).then(([summaryResult, productsResult]) => [summaryResult, productsResult] as const);

  const funnel = buildFunnelFromSummary(summary);

  return {
    periodLabel,
    kpis: buildKpis(summary, periodLabel),
    funnel,
    products: buildProducts(productsResponse),
    traffic: buildTrafficPlaceholder(),
    events: [],
    insights: buildInsights(summary)
  };
}
