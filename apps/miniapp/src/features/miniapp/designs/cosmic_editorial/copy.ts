import type { DeepPartial, MiniAppCopy } from "../../types";

export const cosmicEditorialCopy: DeepPartial<MiniAppCopy> = {
  home: {
    recommendationTitle: "Звёздный компас",
    recommendationSubtitle: "Мягко, глубоко и без лишней мистификации — ваш персональный астрологический разбор.",
    popularProductsTitle: "Избранные разборы",
    recentReportLabel: "Последний разбор"
  },
  reports: {
    catalogTitle: "Библиотека разборов",
    catalogSubtitle: "Редакционная подборка персональных анализов по вашей натальной карте",
    catalogFootnoteTitle: "О каталоге",
    catalogFootnoteBody: "Каждый разбор собирается по единой структуре и готовится в формате PDF."
  },
  flow: {
    birthHint: "Если не знаете точное время, укажите примерное.",
    questionnaireTitle: "Уточняющие вопросы",
    questionnaireSubtitle: "Несколько ответов помогут сделать интерпретацию глубже и точнее.",
    generationSubtitle: "Собираем ваш разбор в редакционном формате."
  },
  result: {
    pdfActionsTitle: "PDF и действия",
    upsellTitle: "Следующий шаг",
    upsellBody: "Для полной картины по всем сферам жизни откройте полный персональный разбор.",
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
