import type { ProductType } from "@astro/api-contracts";

export type { ProductType };

export type ReportStatus = "Готово" | "В обработке" | "Ошибка";

export type MiniAppProduct = {
  id: ProductType;
  title: string;
  priceLabel: string;
  amountRub: number;
  currency: "RUB" | "EUR" | "USD";
  isFree: boolean;
  summary: string;
  detailDescription: string;
  durationLabel: string;
  pagesLabel: string;
  includes: string[];
  recommendation: string;
  badge?: string;
  cardCtaLabel: string;
  detailCtaLabel: string;
  confirmationCtaLabel: string;
  resultSections: Array<{
    title: string;
    body: string;
  }>;
};

export type QuestionnaireAnswers = {
  energyLevel: string;
  focusArea: string;
  changeReadiness: string;
};

export type ReportFormDraft = {
  name: string;
  birth_date: string;
  birth_time: string;
  birth_city: string;
  gender: string;
  product_type: ProductType;
  language: string;
  personal_request: string;
  questionnaire_answers: QuestionnaireAnswers;
};

export type MiniAppReport = {
  id: string;
  productType: ProductType;
  title: string;
  createdAtLabel: string;
  status: ReportStatus;
  birthSummary: {
    name: string;
    birthDate: string;
    birthTime: string;
    birthCity: string;
  };
  keyInsight: string;
  sections: Array<{
    title: string;
    body: string;
  }>;
  pdfReady: boolean;
};

export type BalanceTransaction = {
  id: string;
  title: string;
  subtitle: string;
  amountLabel: string;
};

export type MiniAppProfile = {
  fullName: string;
  phone: string;
  planLabel: string;
  language: string;
};

export type MiniAppSupportLinks = {
  languageLabel: string;
  languageValue: string;
  supportLabel: string;
  supportValue: string;
  privacyLabel: string;
  privacyUrl: string;
  termsLabel: string;
  termsUrl: string;
  refundPolicyLabel: string;
  refundPolicyUrl?: string;
};

export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

export type MiniAppCopy = {
  home: {
    recommendationTitle: string;
    recommendationSubtitle: string;
    popularProductsTitle: string;
    recentReportLabel: string;
  };
  reports: {
    catalogTitle: string;
    catalogSubtitle: string;
    catalogFootnoteTitle: string;
    catalogFootnoteBody: string;
  };
  flow: {
    birthHint: string;
    questionnaireTitle: string;
    questionnaireSubtitle: string;
    generationSubtitle: string;
    confirmationSubtitle: string;
    generationLoadingTitle: string;
    retryCta: string;
    backToConfirmationCta: string;
  };
  result: {
    pdfActionsTitle: string;
    pdfSoonLabel: string;
    upsellTitle: string;
    upsellBody: string;
    upsellCtaLabel: string;
    notFoundTitle: string;
    notFoundBody: string;
    notFoundCta: string;
    errorTitle: string;
    errorBody: string;
  };
  myReports: {
    pageTitle: string;
    openCta: string;
    pdfSoonLabel: string;
    emptyTitle: string;
    emptyBody: string;
    emptyCta: string;
  };
  profile: {
    birthDataTitle: string;
    balanceTitle: string;
  };
  balance: {
    pageTitle: string;
    topUpTitle: string;
    paymentTitle: string;
    historyTitle: string;
    topUpDisabledLabel: string;
    demoHistoryNote: string;
  };
};
