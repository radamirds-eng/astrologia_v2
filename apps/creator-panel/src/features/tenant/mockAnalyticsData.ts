import type { DateRangeKey } from "@/config/types";
import { dateRanges } from "@/config/dateRanges";

export type AnalyticsKpi = {
  label: string;
  value: string;
  helper: string;
};

export type AnalyticsFunnelStep = {
  step: string;
  label: string;
  count: number;
  previousStepConversionRate: number;
  totalConversionRate: number;
};

export type AnalyticsProductRow = {
  product: string;
  views: number;
  formStarts: number;
  generations: number;
  payments: number;
  revenue: string;
  conversion: string;
};

export type AnalyticsTrafficRow = {
  source: string;
  visits: number;
  share: string;
  conversion: string;
};

export type AnalyticsEventRow = {
  id: string;
  userName: string;
  action: string;
  product?: string;
  eventType: string;
  timeLabel: string;
};

export type AnalyticsInsight = {
  id: string;
  text: string;
};

export type AnalyticsMockSnapshot = {
  periodLabel: string;
  kpis: AnalyticsKpi[];
  funnel: AnalyticsFunnelStep[];
  products: AnalyticsProductRow[];
  traffic: AnalyticsTrafficRow[];
  events: AnalyticsEventRow[];
  insights: AnalyticsInsight[];
};

const PERIOD_SCALE: Record<DateRangeKey, number> = {
  today: 0.08,
  "7d": 1,
  "30d": 3.2,
  "90d": 7.5
};

function scaleCount(value: number, scale: number) {
  return Math.max(1, Math.round(value * scale));
}

function formatCount(value: number) {
  return value.toLocaleString("ru-RU");
}

function formatCurrency(value: number) {
  return `${formatCount(value)} ₽`;
}

function formatPercent(value: number) {
  return `${value.toLocaleString("ru-RU", { minimumFractionDigits: 1, maximumFractionDigits: 1 })}%`;
}

function buildFunnel(scale: number): AnalyticsFunnelStep[] {
  const visit = scaleCount(1248, scale);
  const productView = scaleCount(386, scale);
  const formStart = scaleCount(92, scale);
  const formSubmit = scaleCount(64, scale);
  const reportGenerated = scaleCount(38, scale);
  const payment = scaleCount(31, scale);

  const pct = (part: number, whole: number) => (whole > 0 ? (part / whole) * 100 : 0);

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

function buildProducts(scale: number): AnalyticsProductRow[] {
  const rows = [
    { product: "Бесплатный разбор", views: 118, formStarts: 42, generations: 36, payments: 0, revenue: 0 },
    { product: "Личность и потенциал", views: 102, formStarts: 24, generations: 18, payments: 8, revenue: 19920 },
    { product: "Деньги и карьера", views: 70, formStarts: 10, generations: 8, payments: 4, revenue: 12910 },
    { product: "Отношения", views: 58, formStarts: 9, generations: 7, payments: 3, revenue: 7470 },
    { product: "Полный персональный разбор", views: 214, formStarts: 58, generations: 42, payments: 19, revenue: 51870 }
  ];

  return rows.map((row) => {
    const views = scaleCount(row.views, scale);
    const formStarts = scaleCount(row.formStarts, scale);
    const generations = scaleCount(row.generations, scale);
    const payments = scaleCount(row.payments, scale);
    const revenue = scaleCount(row.revenue, scale);

    return {
      product: row.product,
      views,
      formStarts,
      generations,
      payments,
      revenue: formatCurrency(revenue),
      conversion: formatPercent(views > 0 ? (payments / views) * 100 : 0)
    };
  });
}

function buildTraffic(scale: number): AnalyticsTrafficRow[] {
  const rows = [
    { source: "Telegram", visits: 892, share: 71.5, conversion: 2.8 },
    { source: "Instagram", visits: 148, share: 11.9, conversion: 1.9 },
    { source: "TikTok", visits: 96, share: 7.7, conversion: 1.4 },
    { source: "Прямой переход", visits: 72, share: 5.8, conversion: 2.1 },
    { source: "Реферальная ссылка", visits: 40, share: 3.1, conversion: 3.4 }
  ];

  return rows.map((row) => ({
    source: row.source,
    visits: scaleCount(row.visits, scale),
    share: formatPercent(row.share),
    conversion: formatPercent(row.conversion)
  }));
}

function buildEvents(scale: number): AnalyticsEventRow[] {
  void scale;

  return [
    {
      id: "evt-001",
      userName: "Анна",
      action: "Перешла к оплате",
      product: "Полный персональный разбор",
      eventType: "payment_started",
      timeLabel: "2 мин назад"
    },
    {
      id: "evt-002",
      userName: "Мария",
      action: "Получила разбор",
      product: "Личность и потенциал",
      eventType: "report_generated",
      timeLabel: "8 мин назад"
    },
    {
      id: "evt-003",
      userName: "Екатерина",
      action: "Отправила данные рождения",
      product: "Деньги и карьера",
      eventType: "form_submit",
      timeLabel: "14 мин назад"
    },
    {
      id: "evt-004",
      userName: "Ольга",
      action: "Начала форму",
      product: "Отношения",
      eventType: "form_start",
      timeLabel: "21 мин назад"
    },
    {
      id: "evt-005",
      userName: "Демо-клиент",
      action: "Просмотрел продукт",
      product: "Полный персональный разбор",
      eventType: "product_view",
      timeLabel: "27 мин назад"
    },
    {
      id: "evt-006",
      userName: "Анна",
      action: "Открыла Mini App",
      eventType: "app_open",
      timeLabel: "35 мин назад"
    },
    {
      id: "evt-007",
      userName: "Мария",
      action: "Завершила оплату",
      product: "Личность и потенциал",
      eventType: "payment_completed",
      timeLabel: "42 мин назад"
    },
    {
      id: "evt-008",
      userName: "Екатерина",
      action: "Просмотрела продукт",
      product: "Бесплатный разбор",
      eventType: "product_view",
      timeLabel: "51 мин назад"
    }
  ];
}

function buildInsights(): AnalyticsInsight[] {
  return [
    {
      id: "top_product",
      text: "Самый просматриваемый продукт: Полный персональный разбор."
    },
    {
      id: "funnel_drop",
      text: "Есть падение между просмотром продукта и началом формы — проверьте CTA на карточках."
    },
    {
      id: "pilot_cta",
      text: "Для пилота проверьте CTA и цену основного продукта в конструкторе."
    },
    {
      id: "real_later",
      text: "Реальные выводы появятся после подключения analytics events и backend-хранилища."
    }
  ];
}

export function getAnalyticsMockSnapshot(period: DateRangeKey): AnalyticsMockSnapshot {
  const scale = PERIOD_SCALE[period];
  const periodLabel = dateRanges.find((range) => range.key === period)?.labelRu ?? period;
  const funnel = buildFunnel(scale);
  const visitCount = funnel[0]?.count ?? 1;
  const paymentCount = funnel[funnel.length - 1]?.count ?? 0;
  const productViews = funnel[1]?.count ?? 0;
  const formStarts = funnel[2]?.count ?? 0;
  const formSubmits = funnel[3]?.count ?? 0;
  const reportsGenerated = funnel[4]?.count ?? 0;
  const demoRevenue = scaleCount(84700, scale);
  const avgCheck = paymentCount > 0 ? Math.round(demoRevenue / paymentCount) : 0;

  return {
    periodLabel,
    kpis: [
      { label: "Визиты", value: formatCount(visitCount), helper: `Демо · ${periodLabel}` },
      { label: "Просмотры продуктов", value: formatCount(productViews), helper: `Демо · ${periodLabel}` },
      { label: "Начала формы", value: formatCount(formStarts), helper: `Демо · ${periodLabel}` },
      { label: "Отправки формы", value: formatCount(formSubmits), helper: `Демо · ${periodLabel}` },
      { label: "Сгенерированные отчёты", value: formatCount(reportsGenerated), helper: `Демо · ${periodLabel}` },
      { label: "Оплаты", value: formatCount(paymentCount), helper: `Демо · ${periodLabel}` },
      { label: "Демо-выручка", value: formatCurrency(demoRevenue), helper: `Демо · ${periodLabel}` },
      {
        label: "Конверсия в оплату",
        value: formatPercent(visitCount > 0 ? (paymentCount / visitCount) * 100 : 0),
        helper: `Демо · ${periodLabel}`
      },
      {
        label: "Средний чек",
        value: formatCurrency(avgCheck),
        helper: `Демо · ${periodLabel}`
      }
    ],
    funnel,
    products: buildProducts(scale),
    traffic: buildTraffic(scale),
    events: buildEvents(scale),
    insights: buildInsights()
  };
}

export function getAnalyticsFunnelBaseline7d(): AnalyticsFunnelStep[] {
  return buildFunnel(1);
}
