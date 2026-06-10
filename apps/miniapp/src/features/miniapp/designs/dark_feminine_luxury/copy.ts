import type { DeepPartial, MiniAppCopy } from "../../types";

export const darkFeminineLuxuryCopy: DeepPartial<MiniAppCopy> = {
  home: {
    recommendationTitle: "Энергия вашей карты",
    recommendationSubtitle: "Премиальный астрологический анализ без лишнего шума — в формате персонального разбора.",
    popularProductsTitle: "Премиальные разборы",
    recentReportLabel: "Последний разбор"
  },
  reports: {
    catalogTitle: "Коллекция разборов",
    catalogSubtitle: "Эксклюзивные форматы анализа для приватной консультации",
    catalogFootnoteTitle: "О формате",
    catalogFootnoteBody: "Каждый разбор готовится индивидуально и доступен в PDF."
  },
  flow: {
    birthHint: "Если не знаете точное время, укажите примерное.",
    questionnaireTitle: "Дополнительные вопросы",
    questionnaireSubtitle: "Ответы помогут уточнить интерпретацию вашей карты.",
    generationSubtitle: "Готовим ваш персональный разбор."
  },
  result: {
    pdfActionsTitle: "PDF и действия",
    upsellTitle: "Рекомендуем дальше",
    upsellBody: "Полный персональный разбор раскроет все сферы вашей карты в одном документе.",
    upsellCtaLabel: "Перейти к полному разбору"
  },
  profile: {
    birthDataTitle: "Данные рождения",
    balanceTitle: "Баланс"
  },
  balance: {
    pageTitle: "Баланс",
    topUpTitle: "Сумма пополнения",
    paymentTitle: "Способ оплаты",
    historyTitle: "История транзакций"
  }
};
