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
  }
];
