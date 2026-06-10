import type { TenantCopyOverrides } from "@astro/api-contracts";

export type CopyOverrideFieldDef = {
  group: keyof TenantCopyOverrides;
  field: string;
  label: string;
};

export type CopyOverrideFieldGroup = {
  title: string;
  description: string;
  screenHint: string;
  resetGroups: (keyof TenantCopyOverrides)[];
  fields: CopyOverrideFieldDef[];
};

export const COPY_OVERRIDE_FIELD_GROUPS: CopyOverrideFieldGroup[] = [
  {
    title: "Главная",
    description: "Тексты на главном экране Mini App: рекомендации и блок популярных продуктов.",
    screenHint: "Показывается на главном экране",
    resetGroups: ["home"],
    fields: [
      { group: "home", field: "recommendationTitle", label: "Заголовок рекомендации" },
      { group: "home", field: "recommendationSubtitle", label: "Описание рекомендации" },
      { group: "home", field: "popularProductsTitle", label: "Заголовок популярных продуктов" },
      { group: "home", field: "recentReportLabel", label: "Подпись последнего отчёта" }
    ]
  },
  {
    title: "Каталог",
    description: "Заголовки и пояснения на экране каталога разборов.",
    screenHint: "Показывается в каталоге разборов",
    resetGroups: ["reports"],
    fields: [
      { group: "reports", field: "catalogTitle", label: "Название каталога" },
      { group: "reports", field: "catalogSubtitle", label: "Описание каталога" },
      { group: "reports", field: "catalogFootnoteTitle", label: "Заголовок сноски" },
      { group: "reports", field: "catalogFootnoteBody", label: "Текст сноски" }
    ]
  },
  {
    title: "Форма",
    description: "Тексты во время заполнения данных и анкеты.",
    screenHint: "Показывается во время заполнения формы",
    resetGroups: ["flow"],
    fields: [
      { group: "flow", field: "birthHint", label: "Подсказка по дате рождения" },
      { group: "flow", field: "questionnaireTitle", label: "Заголовок уточняющих вопросов" },
      { group: "flow", field: "questionnaireSubtitle", label: "Описание уточняющих вопросов" },
      { group: "flow", field: "generationSubtitle", label: "Текст загрузки генерации" }
    ]
  },
  {
    title: "Результат",
    description: "Тексты на экране готового отчёта и допродажи.",
    screenHint: "Показывается на экране результата",
    resetGroups: ["result"],
    fields: [
      { group: "result", field: "pdfActionsTitle", label: "Блок PDF и действий" },
      { group: "result", field: "upsellTitle", label: "Заголовок допродажи" },
      { group: "result", field: "upsellBody", label: "Текст допродажи" },
      { group: "result", field: "upsellCtaLabel", label: "Кнопка допродажи" }
    ]
  },
  {
    title: "Профиль",
    description: "Подписи в разделе профиля пользователя.",
    screenHint: "Показывается в профиле пользователя",
    resetGroups: ["profile"],
    fields: [
      { group: "profile", field: "birthDataTitle", label: "Данные рождения" },
      { group: "profile", field: "balanceTitle", label: "Баланс" }
    ]
  },
  {
    title: "Баланс",
    description: "Тексты на экране баланса, пополнения и истории.",
    screenHint: "Показывается в разделе баланса",
    resetGroups: ["balance"],
    fields: [
      { group: "balance", field: "pageTitle", label: "Заголовок баланса" },
      { group: "balance", field: "topUpTitle", label: "Сумма пополнения" },
      { group: "balance", field: "paymentTitle", label: "Способ оплаты" },
      { group: "balance", field: "historyTitle", label: "История транзакций" }
    ]
  }
];
