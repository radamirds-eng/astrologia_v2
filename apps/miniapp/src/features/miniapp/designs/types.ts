import type { MiniAppCopy } from "../types";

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
  homeProductColumns: 1 | 2;
  catalogCardDensity: "comfortable" | "compact";
  topbarTitleAlign: "left" | "center";
};

export type MiniAppDesign = {
  id: string;
  name: string;
  description: string;
  tokens: MiniAppDesignTokens;
  copy?: Partial<MiniAppCopy>;
  layout?: Partial<MiniAppDesignLayout>;
};
