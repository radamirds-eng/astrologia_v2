import type { DeepPartial, MiniAppCopy } from "../types";

export type { DeepPartial } from "../types";

export type MiniAppDesignTokens = {
  background: string;
  surface: string;
  surfaceSoft: string;
  text: string;
  mutedText: string;
  border: string;
  primary: string;
  primaryContrast: string;
  primarySoft: string;
  topbarBackground: string;
  bottomNavBackground: string;
  avatarPlaceholder: string;
  mediaPlaceholder: string;
  progressTrack: string;
  loadingDot: string;
  shadowCard: string;
  shadowButton: string;
  radiusCard: string;
  radiusButton: string;
  radiusInput: string;
  radiusBadge: string;
  radiusMedia: string;
  radiusAvatar: string;
  fontFamily: string;
  headingFontFamily: string;
  mutedOnPrimary: string;
};

export type MiniAppDesignLayout = {
  homeVariant: "classic" | "hero_cards" | "compact_list" | "editorial" | "luxury";
  catalogVariant: "cards" | "list" | "editorial_grid" | "stacked_premium";
  productDetailVariant: "classic" | "hero" | "editorial";
  resultVariant: "cards" | "document" | "editorial";
  profileVariant: "classic" | "compact";
};

export type MiniAppDesign = {
  id: string;
  name: string;
  description: string;
  tokens: MiniAppDesignTokens;
  copy?: DeepPartial<MiniAppCopy>;
  layout?: Partial<MiniAppDesignLayout>;
};
