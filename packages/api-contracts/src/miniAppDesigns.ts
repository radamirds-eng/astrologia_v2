export type MiniAppDesignMetadata = {
  id: string;
  name: string;
  description: string;
  mood: string;
  recommendedFor: string;
  previewLabel?: string;
};

export const MINI_APP_DESIGN_CATALOG: MiniAppDesignMetadata[] = [
  {
    id: "wireframe",
    name: "Wireframe",
    description: "Нейтральный структурный UI для настройки и превью",
    mood: "Нейтральный, чистый",
    recommendedFor: "Старт, настройка контента и цен",
    previewLabel: "Открыть превью"
  },
  {
    id: "cosmic_editorial",
    name: "Cosmic Editorial",
    description: "Мягкий космический редакционный стиль с золотыми акцентами и стеклянными карточками",
    mood: "Мечтательный, небесный, редакционный",
    recommendedFor: "Астролог с редакционной подачей, аудитория 28–45",
    previewLabel: "Открыть превью"
  },
  {
    id: "dark_feminine_luxury",
    name: "Dark Feminine Luxury",
    description: "Премиальный тёмный стиль с золотыми рамками и атмосферой приватной консультации",
    mood: "Премиальный, загадочный, женственный",
    recommendedFor: "Премиальный женский астролог, аудитория 30–50",
    previewLabel: "Открыть превью"
  },
  {
    id: "soft_pink_feminine",
    name: "Soft Pink Feminine",
    description: "Тёплый розовый стиль с мягкими формами и бережной эмоциональной подачей",
    mood: "Мягкий, женственный, тёплый",
    recommendedFor: "Коммерческий женский астролог, аудитория 25–40",
    previewLabel: "Открыть превью"
  },
  {
    id: "lunar_alchemy",
    name: "Lunar Alchemy",
    description: "Космическая геометрия с лунным золотом и контрастным тёмным фоном",
    mood: "Мощный, космический, трансформационный",
    recommendedFor: "Космический астролог с геометрической эстетикой, аудитория 28–45",
    previewLabel: "Открыть превью"
  },
  {
    id: "sky_clarity_modern",
    name: "Sky Clarity Modern",
    description: "Светлый современный стиль с небесно-голубыми акцентами и ясной мобильной навигацией",
    mood: "Ясный, современный, спокойный",
    recommendedFor: "Практичный современный астролог, аудитория 25–45",
    previewLabel: "Открыть превью"
  }
];
