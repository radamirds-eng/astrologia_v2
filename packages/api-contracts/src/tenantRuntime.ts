import type { ProductType } from "./generation";

export type TenantProductConfig = {
  productType: ProductType;
  enabled: boolean;
  sortOrder: number;
  title: string;
  shortDescription: string;
  fullDescription: string;
  priceLabel: string;
  amountRub: number;
  badge?: string;
  cardCtaLabel: string;
  detailCtaLabel: string;
  includes: string[];
  howItWorks: string;
};

export type TenantBrandConfig = {
  visibleName: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  heroTitle: string;
  heroSubtitle: string;
};

export type TenantDesignConfig = {
  activeDesignId: string;
  allowPreviewOverride: boolean;
};

export type TenantSupportConfig = {
  languageLabel: string;
  languageValue: string;
  supportLabel: string;
  supportValue: string;
  privacyLabel: string;
  privacyUrl: string;
  termsLabel: string;
  termsUrl: string;
};

export type TenantPaymentMethodConfig = {
  id: string;
  title: string;
  description: string;
};

export type TenantPaymentConfig = {
  topUpPresetAmounts: number[];
  methods: TenantPaymentMethodConfig[];
  providerNote: string;
};

export type TenantCopyOverrides = {
  home?: {
    recommendationTitle?: string;
    recommendationSubtitle?: string;
    popularProductsTitle?: string;
    recentReportLabel?: string;
  };
  reports?: {
    catalogTitle?: string;
    catalogSubtitle?: string;
    catalogFootnoteTitle?: string;
    catalogFootnoteBody?: string;
  };
  flow?: {
    birthHint?: string;
    questionnaireTitle?: string;
    questionnaireSubtitle?: string;
    generationSubtitle?: string;
  };
  result?: {
    pdfActionsTitle?: string;
    upsellTitle?: string;
    upsellBody?: string;
    upsellCtaLabel?: string;
  };
  profile?: {
    birthDataTitle?: string;
    balanceTitle?: string;
  };
  balance?: {
    pageTitle?: string;
    topUpTitle?: string;
    paymentTitle?: string;
    historyTitle?: string;
  };
};

export type TenantRuntimeConfig = {
  tenantId: string;
  brand: TenantBrandConfig;
  products: TenantProductConfig[];
  design: TenantDesignConfig;
  support: TenantSupportConfig;
  payments: TenantPaymentConfig;
  copyOverrides?: TenantCopyOverrides;
};

export const DEFAULT_TENANT_RUNTIME_CONFIG: TenantRuntimeConfig = {
  tenantId: "demo-tenant",
  brand: {
    visibleName: "Ваш астролог",
    welcomeTitle: "Добро пожаловать",
    welcomeSubtitle: "Я помогу вам раскрыть потенциал с помощью звезд.",
    heroTitle: "Ваш путь к звездам",
    heroSubtitle: "Узнайте свои сильные стороны, потенциал и важные жизненные сценарии."
  },
  products: [
    {
      productType: "free",
      enabled: true,
      sortOrder: 1,
      title: "Бесплатный разбор",
      shortDescription: "Базовый анализ вашей натальной карты для знакомства с сервисом.",
      fullDescription: "Краткий анализ вашей натальной карты.",
      priceLabel: "бесплатно",
      amountRub: 0,
      cardCtaLabel: "Получить бесплатно",
      detailCtaLabel: "Получить бесплатный разбор",
      includes: [
        "Общая картина натальной карты",
        "Сильные стороны и базовые особенности",
        "Короткие рекомендации для старта",
        "PDF-версия разбора"
      ],
      howItWorks: "Заполните данные о рождении, мы рассчитываем карту и собираем короткий текстовый разбор."
    },
    {
      productType: "low_ticket_personal_growth",
      enabled: true,
      sortOrder: 2,
      title: "Личность и потенциал",
      shortDescription: "Анализ личности, сильных сторон, потенциала и направлений роста.",
      fullDescription: "Анализ личности, сильных сторон, потенциала и направлений роста.",
      priceLabel: "990 ₽",
      amountRub: 990,
      cardCtaLabel: "Выбрать",
      detailCtaLabel: "Купить разбор",
      includes: [
        "Ключевые особенности характера",
        "Сильные стороны и зоны роста",
        "Внутренние опоры и таланты",
        "Рекомендации по самореализации"
      ],
      howItWorks: "Сначала собираем точные данные рождения, затем рассчитываем карту и готовим персональный разбор по личности."
    },
    {
      productType: "low_ticket_money",
      enabled: true,
      sortOrder: 3,
      title: "Деньги и карьера",
      shortDescription: "Анализ финансового потенциала и карьерных возможностей.",
      fullDescription: "Узнайте свои сильные стороны и найдите путь к профессиональной реализации, заложенный в вашей натальной карте.",
      priceLabel: "1490 ₽",
      amountRub: 1490,
      cardCtaLabel: "Выбрать",
      detailCtaLabel: "Купить разбор",
      includes: [
        "Анализ 10 дома гороскопа",
        "Финансовые блокировки и пути их преодоления",
        "Скрытые таланты, приносящие доход",
        "Рекомендации по выбору ниши"
      ],
      howItWorks: "Заполните данные о рождении, мы рассчитываем натальную карту и готовим персональный разбор по деньгам и карьере."
    },
    {
      productType: "low_ticket_relationships",
      enabled: true,
      sortOrder: 4,
      title: "Отношения",
      shortDescription: "Личные сценарии в отношениях, эмоциональные паттерны, ожидания от партнёра и рекомендации.",
      fullDescription: "Личные сценарии в отношениях, эмоциональные паттерны, ожидания от партнёра и рекомендации.",
      priceLabel: "1290 ₽",
      amountRub: 1290,
      cardCtaLabel: "Выбрать",
      detailCtaLabel: "Купить разбор",
      includes: [
        "Эмоциональные паттерны в близости",
        "Ожидания от партнёра",
        "Личные сценарии в отношениях",
        "Рекомендации для гармоничных связей"
      ],
      howItWorks: "Мы используем данные рождения одного человека, чтобы показать ваши личные сценарии отношений и эмоциональные потребности."
    },
    {
      productType: "main_product",
      enabled: true,
      sortOrder: 5,
      title: "Полный персональный разбор",
      shortDescription: "Максимально подробная расшифровка всех сфер жизни в одном документе.",
      fullDescription: "Натальная карта, личность, деньги, отношения, рекомендации",
      priceLabel: "3490 ₽",
      amountRub: 3490,
      badge: "Хит",
      cardCtaLabel: "Оформить",
      detailCtaLabel: "Купить разбор",
      includes: [
        "Натальная карта и базовые астрологические данные",
        "Личность и потенциал",
        "Деньги и карьера",
        "Отношения и рекомендации"
      ],
      howItWorks: "Для полного разбора мы собираем данные рождения, ваш личный запрос и короткий опросник, чтобы углубить интерпретацию."
    }
  ],
  design: {
    activeDesignId: "wireframe",
    allowPreviewOverride: true
  },
  support: {
    languageLabel: "Язык",
    languageValue: "Русский",
    supportLabel: "Поддержка",
    supportValue: "@astroguide_support",
    privacyLabel: "Политика конфиденциальности",
    privacyUrl: "https://example.com/privacy",
    termsLabel: "Пользовательское соглашение",
    termsUrl: "https://example.com/terms"
  },
  payments: {
    topUpPresetAmounts: [500, 1000, 2000, 5000, 10000],
    methods: [
      { id: "bank_card", title: "Банковская карта", description: "Без комиссии" },
      { id: "crypto", title: "Криптовалюта", description: "USDT, TON, BTC" },
      { id: "manual", title: "Другой способ оплаты", description: "Альтернативные методы" }
    ],
    providerNote: "Платёжные провайдеры будут подключены позже."
  },
  copyOverrides: {
    home: {
      recommendationTitle: "Популярные разборы",
      recommendationSubtitle: "Подберите подходящий формат и начните с того, что для вас сейчас важнее."
    },
    reports: {
      catalogTitle: "Разборы",
      catalogSubtitle: "Выберите формат детального анализа",
      catalogFootnoteTitle: "Структура каталога",
      catalogFootnoteBody: "Все 5 продуктов совпадают с утвержденной матрицей и используют единые типы для дальнейшей интеграции."
    },
    flow: {
      birthHint: "Если не знаете точное время, укажите примерное.",
      questionnaireTitle: "Дополнительная информация",
      questionnaireSubtitle: "Короткий опросник для более глубокого анализа вашей карты.",
      generationSubtitle: "Мы собираем ваш разбор по утверждённой структуре."
    },
    result: {
      pdfActionsTitle: "PDF и действия",
      upsellTitle: "Рекомендуем дальше",
      upsellBody: "Если хотите получить полную картину по всем сферам жизни, откройте полный персональный разбор.",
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
  }
};
