export type ReadingModeId =
  | "free-start"
  | "personality-code"
  | "money-code"
  | "relationships-code"
  | "compatibility-lite";

export type ReadingFocus = "personality" | "money" | "relationships" | "general";
export type ReadingDepth = "free" | "extended";
export type ReadingAccessLevel = "free" | "preview" | "full" | "locked";
export type ReadingStatus = "draft" | "submitted" | "processing" | "ready" | "failed";
export type ReadingSource = "web" | "telegram" | "unknown";
export type ContactMethod = "telegram" | "email" | "none";
export type BirthField = "name" | "birthDate" | "birthTime" | "birthPlace";
export type ReadingActionType = "save" | "open-full" | "start-new" | "view-readings" | "edit-birth-data";
export type FunnelEventName =
  | "app_opened"
  | "reading_mode_viewed"
  | "reading_started"
  | "reading_submitted"
  | "reading_ready"
  | "reading_saved"
  | "style_changed"
  | "profile_viewed";

export type BirthData = {
  name: string;
  birthDate: string;
  birthTime?: string;
  birthPlace?: string;
};

export type CompatibilityBirthData = {
  firstPerson: BirthData;
  secondPerson: BirthData;
};

export type TelegramUserShell = {
  id?: number;
  username?: string;
  firstName?: string;
  lastName?: string;
  languageCode?: string;
};

export type TelegramLaunchContext = {
  source: ReadingSource;
  isTelegram: boolean;
  startParam?: string;
  user?: TelegramUserShell;
  hasRawInitData: boolean;
};

export type UserProfile = {
  id: string;
  displayName?: string;
  contact?: string;
  contactMethod: ContactMethod;
  birthData?: BirthData;
  selectedThemeId: string;
  notificationsEnabled: boolean;
  source: ReadingSource;
  telegram?: TelegramUserShell;
  lastRequestId?: string;
  lastReadingId?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type ReadingMode = {
  id: ReadingModeId;
  titleRu: string;
  shortTitleRu: string;
  descriptionRu: string;
  emotionalPromiseRu: string;
  focus: ReadingFocus;
  requiredBirthFields: BirthField[];
  optionalBirthFields: BirthField[];
  requiresSecondPerson: boolean;
  resultDepth: ReadingDepth;
  accessLevel: ReadingAccessLevel;
  futureBackendKey: string;
  primaryCtaRu: string;
  emptyStateRu: string;
  resultTitleTemplateRu: string;
};

export type ReadingRequest = {
  id: string;
  modeId: ReadingModeId;
  focus: ReadingFocus;
  source: ReadingSource;
  status: ReadingStatus;
  birthData: BirthData;
  compatibilityData?: CompatibilityBirthData;
  contactMethod?: ContactMethod;
  telegram?: TelegramUserShell;
  createdAt: string;
  updatedAt: string;
};

export type ReadingBlock = {
  id: string;
  titleRu: string;
  bodyRu: string;
  tone: string;
  accessLevel: ReadingAccessLevel;
  order: number;
  isLocked?: boolean;
  unlockHintRu?: string;
};

export type ReadingAction = {
  id: string;
  labelRu: string;
  type: ReadingActionType;
  target?: string;
};

export type ReadingResult = {
  id: string;
  requestId: string;
  modeId: ReadingModeId;
  focus: ReadingFocus;
  status: ReadingStatus;
  accessLevel: ReadingAccessLevel;
  titleRu: string;
  subtitleRu: string;
  summaryRu: string;
  blocks: ReadingBlock[];
  actions: ReadingAction[];
  createdAt: string;
  updatedAt: string;
  saved: boolean;
};

export type FunnelEvent = {
  id: string;
  name: FunnelEventName;
  source: ReadingSource;
  readingModeId?: ReadingModeId;
  readingRequestId?: string;
  readingResultId?: string;
  createdAt: string;
};

export type ReadingTheme = {
  id: string;
  name:
    | "Sky Light"
    | "Dark Cosmic Gold"
    | "Pink Soft Love"
    | "Dark Feminine Luxury"
    | "Soft Dreamy Astro";
  description: string;
  mood: string;
  backgroundStyle: {
    image: string;
  };
  cardStyle: {
    radius: string;
    borderWidth: string;
    shadow: string;
  };
  navStyle: {
    radius: string;
    itemRadius: string;
    shadow: string;
  };
  buttonStyle: {
    radius: string;
    background: string;
    shadow: string;
  };
  decorativeStyle: "sky" | "gold" | "love" | "velvet" | "dream";
  heroTone: string;
  loadingTone: string;
  resultTone: string;
  colors: {
    background: string;
    surface: string;
    surfaceSoft: string;
    text: string;
    mutedText: string;
    accent: string;
    accentText: string;
    border: string;
    glow: string;
  };
};
