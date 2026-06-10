import type { ProductType } from "./generation";

export type TenantCurrency = "RUB" | "EUR" | "USD";

export type TenantProductConfig = {
  productType: ProductType;
  enabled: boolean;
  sortOrder: number;
  displayTitle: string;
  shortTitle?: string;
  shortDescription: string;
  fullDescription: string;
  priceAmount: number;
  priceLabel: string;
  currency: TenantCurrency;
  cardCtaLabel: string;
  detailCtaLabel: string;
  confirmationCtaLabel?: string;
  badge?: string;
  includes: string[];
  howItWorks: string;
};

export type TenantBrandConfig = {
  creatorDisplayName: string;
  brandName: string;
  appName: string;
  tagline: string;
  welcomeTitle: string;
  welcomeSubtitle: string;
  heroTitle: string;
  heroSubtitle: string;
  avatarUrl?: string;
  coverUrl?: string;
};

export type TenantDesignConfig = {
  activeDesignId: string;
  allowPreviewOverride: boolean;
  activeCopyPresetId?: string;
  activeLayoutPresetId?: string;
};

export type TenantSupportConfig = {
  supportContact: string;
  telegramBotUsername?: string;
  privacyUrl?: string;
  termsUrl?: string;
  refundPolicyUrl?: string;
};

export type TenantPaymentMethodConfig = {
  id: string;
  title: string;
  description: string;
};

export type TenantPaymentConfig = {
  currency: TenantCurrency;
  paymentsEnabled: boolean;
  providerStatus: "not_configured" | "pending" | "active";
  providerNote: string;
  topUpPresetAmounts: number[];
  methods: TenantPaymentMethodConfig[];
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
  design: TenantDesignConfig;
  products: TenantProductConfig[];
  support: TenantSupportConfig;
  payments: TenantPaymentConfig;
  copyOverrides?: TenantCopyOverrides;
  updatedAt: string;
};

const defaultUpdatedAt = "2026-06-10T00:00:00.000Z";

export const DEFAULT_TENANT_RUNTIME_CONFIG: TenantRuntimeConfig = {
  tenantId: "demo-tenant",
  updatedAt: defaultUpdatedAt,
  brand: {
    creatorDisplayName: "Арина Солнцева",
    brandName: "Ваш астролог",
    appName: "Astroguide Mini App",
    tagline: "Персональные астрологические разборы",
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
      displayTitle: "Бесплатный разбор",
      shortDescription: "Базовый анализ вашей натальной карты для знакомства с сервисом.",
      fullDescription: "Краткий анализ вашей натальной карты.",
      priceAmount: 0,
      priceLabel: "бесплатно",
      currency: "RUB",
      cardCtaLabel: "Получить бесплатно",
      detailCtaLabel: "Получить бесплатный разбор",
      confirmationCtaLabel: "Сгенерировать разбор",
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
      displayTitle: "Личность и потенциал",
      shortDescription: "Анализ личности, сильных сторон, потенциала и направлений роста.",
      fullDescription: "Анализ личности, сильных сторон, потенциала и направлений роста.",
      priceAmount: 990,
      priceLabel: "990 ₽",
      currency: "RUB",
      cardCtaLabel: "Выбрать",
      detailCtaLabel: "Купить разбор",
      confirmationCtaLabel: "Оплатить и сгенерировать",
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
      displayTitle: "Деньги и карьера",
      shortDescription: "Анализ финансового потенциала и карьерных возможностей.",
      fullDescription: "Узнайте свои сильные стороны и найдите путь к профессиональной реализации, заложенный в вашей натальной карте.",
      priceAmount: 1490,
      priceLabel: "1490 ₽",
      currency: "RUB",
      cardCtaLabel: "Выбрать",
      detailCtaLabel: "Купить разбор",
      confirmationCtaLabel: "Оплатить и сгенерировать",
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
      displayTitle: "Отношения",
      shortDescription: "Личные сценарии в отношениях, эмоциональные паттерны, ожидания от партнёра и рекомендации.",
      fullDescription: "Личные сценарии в отношениях, эмоциональные паттерны, ожидания от партнёра и рекомендации.",
      priceAmount: 1290,
      priceLabel: "1290 ₽",
      currency: "RUB",
      cardCtaLabel: "Выбрать",
      detailCtaLabel: "Купить разбор",
      confirmationCtaLabel: "Оплатить и сгенерировать",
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
      displayTitle: "Полный персональный разбор",
      shortDescription: "Максимально подробная расшифровка всех сфер жизни в одном документе.",
      fullDescription: "Натальная карта, личность, деньги, отношения, рекомендации",
      priceAmount: 3490,
      priceLabel: "3490 ₽",
      currency: "RUB",
      badge: "Хит",
      cardCtaLabel: "Оформить",
      detailCtaLabel: "Купить разбор",
      confirmationCtaLabel: "Оплатить и сгенерировать",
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
    supportContact: "@astroguide_support",
    telegramBotUsername: "@astro_line_bot",
    privacyUrl: "https://example.com/privacy",
    termsUrl: "https://example.com/terms",
    refundPolicyUrl: "https://example.com/refund"
  },
  payments: {
    currency: "RUB",
    paymentsEnabled: false,
    providerStatus: "not_configured",
    providerNote: "Платёжные провайдеры будут подключены позже.",
    topUpPresetAmounts: [500, 1000, 2000, 5000, 10000],
    methods: [
      { id: "bank_card", title: "Банковская карта", description: "Без комиссии" },
      { id: "crypto", title: "Криптовалюта", description: "USDT, TON, BTC" },
      { id: "manual", title: "Другой способ оплаты", description: "Альтернативные методы" }
    ]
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
