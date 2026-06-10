import type { DeepPartial, MiniAppCopy } from "../../types";

export const lunarAlchemyCopy: DeepPartial<MiniAppCopy> = {
  home: {
    recommendationTitle: "Лунная карта",
    recommendationSubtitle: "Космическая геометрия вашей натальной карты — где спрятан ресурс и точка роста.",
    popularProductsTitle: "Разборы",
    recentReportLabel: "Последний разбор"
  },
  reports: {
    catalogTitle: "Каталог разборов",
    catalogSubtitle: "Структурированные форматы анализа с космической геометрией карты",
    catalogFootnoteTitle: "О структуре",
    catalogFootnoteBody: "Каждый разбор строится на точных астрологических данных и готовится в PDF."
  },
  flow: {
    birthHint: "Если не знаете точное время, укажите примерное.",
    questionnaireTitle: "Уточняющий опросник",
    questionnaireSubtitle: "Ответы помогут выявить ключевые точки трансформации в карте.",
    generationSubtitle: "Рассчитываем карту и собираем ваш разбор."
  },
  result: {
    pdfActionsTitle: "PDF и действия",
    upsellTitle: "Следующий шаг",
    upsellBody: "Полный персональный разбор объединит все сферы карты в одном документе.",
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
