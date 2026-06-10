import type { ProductType, TenantCopyOverrides } from "@astro/api-contracts";
import type {
  BalanceTransaction,
  DeepPartial,
  MiniAppCopy,
  MiniAppProduct,
  MiniAppProfile,
  MiniAppReport,
  ReportFormDraft
} from "./types";

type CanonicalProductContent = Pick<MiniAppProduct, "durationLabel" | "pagesLabel" | "recommendation" | "resultSections">;

export const canonicalProductContent: Record<ProductType, CanonicalProductContent> = {
  free: {
    durationLabel: "~3 мин",
    pagesLabel: "Краткий текстовый разбор",
    recommendation: "Заполните данные о рождении, мы рассчитываем карту и собираем короткий текстовый разбор.",
    resultSections: [
      {
        title: "Главные выводы",
        body: "Ваши природные сильные стороны уже видны в базовой конфигурации карты. Вам важно опираться на интуицию и собственный темп."
      },
      {
        title: "Личность и потенциал",
        body: "У вас хорошо проявляется способность быстро считывать настроение людей и гибко реагировать на перемены."
      },
      {
        title: "Рекомендации",
        body: "Начните с небольших решений, которые дают ощущение устойчивости: режим, фокус и ясные приоритеты."
      }
    ]
  },
  low_ticket_personal_growth: {
    durationLabel: "~15 мин",
    pagesLabel: "15-20 страниц",
    recommendation: "Сначала собираем точные данные рождения, затем рассчитываем карту и готовим персональный разбор по личности.",
    resultSections: [
      {
        title: "Главные выводы",
        body: "Ваш потенциал раскрывается через самостоятельность, наблюдательность и умение выстраивать собственную систему ценностей."
      },
      {
        title: "Личность и потенциал",
        body: "У вас выражен внутренний стержень и потребность идти своим путем. Важную роль играют дисциплина и личные смыслы."
      },
      {
        title: "Рекомендации",
        body: "Чаще опирайтесь на долгие циклы, а не на быстрые результаты. Так ваши природные таланты проявляются увереннее."
      }
    ]
  },
  low_ticket_money: {
    durationLabel: "~20 мин",
    pagesLabel: "20-25 страниц",
    recommendation: "Заполните данные о рождении, мы рассчитываем натальную карту и готовим персональный разбор по деньгам и карьере.",
    resultSections: [
      {
        title: "Главные выводы",
        body: "Ваш финансовый рост связан с ясной специализацией и умением переводить навыки в понятную ценность для других."
      },
      {
        title: "Деньги и карьера",
        body: "Лучше всего у вас работают роли, где есть ответственность, системность и возможность принимать решения на перспективу."
      },
      {
        title: "Рекомендации",
        body: "Держите фокус на направлениях, где сочетаются аналитика, устойчивый ритм и конкретный измеримый результат."
      }
    ]
  },
  low_ticket_relationships: {
    durationLabel: "~20 мин",
    pagesLabel: "18-25 страниц",
    recommendation: "Мы используем данные рождения одного человека, чтобы показать ваши личные сценарии отношений и эмоциональные потребности.",
    resultSections: [
      {
        title: "Главные выводы",
        body: "В отношениях для вас особенно важны эмоциональная безопасность, уважение к личным границам и честный диалог."
      },
      {
        title: "Отношения",
        body: "Вы чувствительны к атмосфере, быстро замечаете напряжение и лучше раскрываетесь рядом с предсказуемым и зрелым партнером."
      },
      {
        title: "Рекомендации",
        body: "Полезно заранее проговаривать ожидания и не брать на себя лишнюю эмоциональную ответственность за другого человека."
      }
    ]
  },
  main_product: {
    durationLabel: "~45 мин",
    pagesLabel: "50+ страниц",
    recommendation: "Для полного разбора мы собираем данные рождения, ваш личный запрос и короткий опросник, чтобы углубить интерпретацию.",
    resultSections: [
      {
        title: "Главные выводы",
        body: "Ваш путь строится на сочетании внутренней глубины, практичности и способности видеть скрытые причины происходящего."
      },
      {
        title: "Личность и потенциал",
        body: "Фундамент вашего характера, ключевые сильные стороны и зоны для развития. Ваш внутренний стержень и способы самовыражения в мире."
      },
      {
        title: "Деньги и карьера",
        body: "Финансовый потенциал, благоприятные сферы для заработка и карьерного роста. Как вы взаимодействуете с материальными ресурсами."
      },
      {
        title: "Отношения",
        body: "Ваш стиль привязанности, эмоциональные потребности и типичные сценарии в партнерстве. Что вам действительно важно для глубокой связи."
      },
      {
        title: "Рекомендации",
        body: "Практические советы по гармонизации напряженных аспектов и максимальному раскрытию вашего заложенного потенциала."
      },
      {
        title: "Данные вашей карты",
        body: "Подробности о положении планет и домов на момент вашего рождения — для тех, кто хочет заглянуть глубже."
      }
    ]
  }
};

export const canonicalCopy: MiniAppCopy = {
  home: {
    recommendationTitle: "Ваш путь к звездам",
    recommendationSubtitle: "Узнайте свои сильные стороны, потенциал и важные жизненные сценарии.",
    popularProductsTitle: "Популярные разборы",
    recentReportLabel: "Последний отчёт"
  },
  reports: {
    catalogTitle: "Разборы",
    catalogSubtitle: "Выберите формат детального анализа",
    catalogFootnoteTitle: "Как выбрать разбор",
    catalogFootnoteBody:
      "Начните с бесплатного разбора — так проще познакомиться с форматом. Остальные разборы углубляют отдельные темы."
  },
  flow: {
    birthHint: "Если не знаете точное время, укажите примерное.",
    questionnaireTitle: "Дополнительная информация",
    questionnaireSubtitle: "Короткий опросник для более глубокого анализа вашей карты.",
    generationSubtitle: "Считаем карту и готовим ваш персональный разбор.",
    confirmationSubtitle: "После подтверждения мы подготовим ваш разбор. Это займёт несколько минут.",
    generationLoadingTitle: "Готовим ваш разбор",
    retryCta: "Попробовать снова",
    backToConfirmationCta: "Вернуться и проверить данные"
  },
  result: {
    pdfActionsTitle: "Сохранить и поделиться",
    pdfSoonLabel: "PDF будет доступен позже",
    upsellTitle: "Рекомендуем дальше",
    upsellBody: "Если хотите получить полную картину по всем сферам жизни, откройте полный персональный разбор.",
    upsellCtaLabel: "Перейти к полному разбору",
    notFoundTitle: "Разбор не найден",
    notFoundBody: "Возможно, он был удалён или ссылка устарела.",
    notFoundCta: "Выбрать разбор",
    errorTitle: "Не удалось подготовить разбор",
    errorBody: "Попробуйте пройти путь заново или выберите другой формат разбора."
  },
  myReports: {
    pageTitle: "Мои отчёты",
    openCta: "Открыть",
    pdfSoonLabel: "PDF скоро",
    emptyTitle: "Пока нет разборов",
    emptyBody: "Начните с бесплатного разбора, и первый отчёт появится здесь.",
    emptyCta: "Получить первый разбор"
  },
  profile: {
    birthDataTitle: "Мои данные рождения",
    balanceTitle: "Текущий баланс"
  },
  balance: {
    pageTitle: "Баланс",
    topUpTitle: "Сумма пополнения",
    paymentTitle: "Способ оплаты",
    historyTitle: "История транзакций",
    topUpDisabledLabel: "Пополнение скоро будет доступно",
    demoHistoryNote: "Пример операций для демонстрации."
  }
};

export const loadingSteps = [
  "Проверяем данные рождения",
  "Рассчитываем натальную карту",
  "Собираем персональный текст",
  "Финальная проверка"
];

export const profilePreset: MiniAppProfile = {
  fullName: "Алексей Иванов",
  phone: "+7 999 123-45-67",
  planLabel: "Бесплатный план",
  language: "Русский"
};

export const transactionSeed: BalanceTransaction[] = [
  { id: "tx-1", title: "Пополнение (Карта)", subtitle: "12 Окт, 14:30", amountLabel: "+ ₽ 1000" },
  { id: "tx-2", title: "Разбор отношений", subtitle: "10 Окт, 09:15", amountLabel: "- ₽ 250" }
];

export const defaultDraft: ReportFormDraft = {
  name: "Иван Иванов",
  birth_date: "15.08.1990",
  birth_time: "14:30",
  birth_city: "Москва, Россия",
  gender: "Мужской",
  product_type: "main_product",
  language: "Русский",
  personal_request: "",
  questionnaire_answers: {
    energyLevel: "3",
    focusArea: "Карьера",
    changeReadiness: "Открыт, но с опаской"
  }
};

function applySectionOverrides<T extends Record<string, string>>(base: T, overrides?: Partial<T>): T {
  if (!overrides) {
    return base;
  }

  const next = { ...base };
  for (const [key, value] of Object.entries(overrides)) {
    if (typeof value === "string" && value.trim()) {
      (next as Record<string, string>)[key] = value.trim();
    }
  }

  return next;
}

function mergeCopyOverrides(base: MiniAppCopy, overrides?: TenantCopyOverrides | DeepPartial<MiniAppCopy>) {
  if (!overrides) {
    return base;
  }

  return {
    home: applySectionOverrides(base.home, overrides.home),
    reports: applySectionOverrides(base.reports, overrides.reports),
    flow: applySectionOverrides(base.flow, overrides.flow),
    result: applySectionOverrides(base.result, overrides.result),
    myReports: applySectionOverrides(
      base.myReports,
      "myReports" in overrides ? overrides.myReports : undefined
    ),
    profile: applySectionOverrides(base.profile, overrides.profile),
    balance: applySectionOverrides(base.balance, overrides.balance)
  };
}

export function resolveCopy(base: MiniAppCopy, designCopy?: DeepPartial<MiniAppCopy>, tenantOverrides?: TenantCopyOverrides) {
  return mergeCopyOverrides(mergeCopyOverrides(base, designCopy), tenantOverrides);
}

export function buildSeedReport(product: MiniAppProduct, id: string, createdAtLabel: string, birthSummary: MiniAppReport["birthSummary"]): MiniAppReport {
  return {
    id,
    productType: product.id,
    title: product.title,
    createdAtLabel,
    status: "Готово",
    birthSummary,
    keyInsight: product.resultSections[0]?.body ?? "",
    sections: product.resultSections,
    pdfReady: true
  };
}
