import type { DeepPartial, MiniAppCopy } from "../../types";

export const skyClarityModernCopy: DeepPartial<MiniAppCopy> = {
  home: {
    recommendationTitle: "Астрология в кармане",
    recommendationSubtitle: "Понятный персональный разбор без лишней воды — быстро, ясно, по делу.",
    popularProductsTitle: "Разборы",
    recentReportLabel: "Последний отчёт"
  },
  reports: {
    catalogTitle: "Каталог разборов",
    catalogSubtitle: "Выберите формат анализа — всё структурировано и готово к чтению",
    catalogFootnoteTitle: "О каталоге",
    catalogFootnoteBody: "Все разборы готовятся по единой структуре и доступны в PDF."
  },
  flow: {
    birthHint: "Если не знаете точное время, укажите примерное.",
    questionnaireTitle: "Дополнительная информация",
    questionnaireSubtitle: "Короткий опросник для более точного анализа карты.",
    generationSubtitle: "Рассчитываем карту и готовим ваш разбор."
  },
  result: {
    pdfActionsTitle: "PDF и действия",
    upsellTitle: "Рекомендуем дальше",
    upsellBody: "Полный персональный разбор даст целостную картину по всем сферам жизни.",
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
