import type { TenantCopyOverrides } from "@astro/api-contracts";

export type CopyOverrideFieldDef = {
  group: keyof TenantCopyOverrides;
  field: string;
  label: string;
};

export const COPY_OVERRIDE_FIELD_GROUPS: {
  title: string;
  fields: CopyOverrideFieldDef[];
}[] = [
  {
    title: "Главная",
    fields: [
      { group: "home", field: "recommendationTitle", label: "Заголовок рекомендации" },
      { group: "home", field: "recommendationSubtitle", label: "Подзаголовок рекомендации" },
      { group: "home", field: "popularProductsTitle", label: "Заголовок популярных разборов" },
      { group: "home", field: "recentReportLabel", label: "Подпись последнего отчёта" }
    ]
  },
  {
    title: "Каталог",
    fields: [
      { group: "reports", field: "catalogTitle", label: "Заголовок каталога" },
      { group: "reports", field: "catalogSubtitle", label: "Подзаголовок каталога" },
      { group: "reports", field: "catalogFootnoteTitle", label: "Заголовок сноски" },
      { group: "reports", field: "catalogFootnoteBody", label: "Текст сноски" }
    ]
  },
  {
    title: "Форма",
    fields: [
      { group: "flow", field: "birthHint", label: "Подсказка по дате рождения" },
      { group: "flow", field: "questionnaireTitle", label: "Заголовок анкеты" },
      { group: "flow", field: "questionnaireSubtitle", label: "Подзаголовок анкеты" },
      { group: "flow", field: "generationSubtitle", label: "Подзаголовок генерации" }
    ]
  },
  {
    title: "Результат",
    fields: [
      { group: "result", field: "pdfActionsTitle", label: "Заголовок действий с PDF" },
      { group: "result", field: "upsellTitle", label: "Заголовок допродажи" },
      { group: "result", field: "upsellBody", label: "Текст допродажи" },
      { group: "result", field: "upsellCtaLabel", label: "Кнопка допродажи" }
    ]
  },
  {
    title: "Профиль",
    fields: [
      { group: "profile", field: "birthDataTitle", label: "Заголовок данных рождения" },
      { group: "profile", field: "balanceTitle", label: "Заголовок баланса" }
    ]
  },
  {
    title: "Баланс",
    fields: [
      { group: "balance", field: "pageTitle", label: "Заголовок страницы баланса" },
      { group: "balance", field: "topUpTitle", label: "Заголовок пополнения" },
      { group: "balance", field: "paymentTitle", label: "Заголовок оплаты" },
      { group: "balance", field: "historyTitle", label: "Заголовок истории" }
    ]
  }
];
