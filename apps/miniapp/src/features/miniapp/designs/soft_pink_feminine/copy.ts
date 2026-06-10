import type { DeepPartial, MiniAppCopy } from "../../types";

export const softPinkFeminineCopy: DeepPartial<MiniAppCopy> = {
  home: {
    recommendationTitle: "Ваши чувства и опоры",
    recommendationSubtitle: "Разбор, который бережно объясняет вас — сценарии, чувства и внутренние опоры.",
    popularProductsTitle: "Популярные разборы",
    recentReportLabel: "Последний разбор"
  },
  reports: {
    catalogTitle: "Разборы",
    catalogSubtitle: "Выберите формат, который мягко раскроет вашу карту",
    catalogFootnoteTitle: "О разборах",
    catalogFootnoteBody: "Все форматы готовятся персонально и доступны в PDF."
  },
  flow: {
    birthHint: "Если не знаете точное время, укажите примерное.",
    questionnaireTitle: "Несколько вопросов",
    questionnaireSubtitle: "Ответы помогут сделать разбор ещё точнее и бережнее.",
    generationSubtitle: "Собираем ваш персональный разбор с заботой."
  },
  result: {
    pdfActionsTitle: "PDF и действия",
    upsellTitle: "Следующий шаг",
    upsellBody: "Полный персональный разбор поможет увидеть все сферы жизни в одном документе.",
    upsellCtaLabel: "Перейти к полному разбору"
  },
  profile: {
    birthDataTitle: "Мои данные рождения",
    balanceTitle: "Текущий баланс"
  },
  balance: {
    pageTitle: "Баланс",
    topUpTitle: "Сумма пополнения",
    paymentTitle: "Способ оплаты",
    historyTitle: "История транзакций"
  }
};
