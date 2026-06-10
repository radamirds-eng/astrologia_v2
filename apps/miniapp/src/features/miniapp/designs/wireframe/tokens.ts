import type { MiniAppDesign } from "../types";

export const wireframeDesign: MiniAppDesign = {
  id: "wireframe",
  name: "Wireframe",
  description: "Neutral grayscale structural UI",
  tokens: {
    background: "#f5f3f1",
    surface: "#ffffff",
    surfaceSoft: "#efebea",
    text: "#111111",
    mutedText: "#5f5b58",
    border: "#d8ccc8",
    primary: "#111111",
    primaryContrast: "#ffffff",
    primarySoft: "#efebea",
    topbarBackground: "rgba(245, 243, 241, 0.96)",
    bottomNavBackground: "rgba(255, 255, 255, 0.96)",
    avatarPlaceholder: "#efebea",
    mediaPlaceholder: "#efebea",
    progressTrack: "#e4dbd8",
    loadingDot: "#111111",
    shadowCard: "none",
    shadowButton: "none",
    radiusCard: "16px",
    radiusButton: "8px",
    radiusInput: "12px",
    radiusBadge: "6px",
    radiusMedia: "16px",
    radiusAvatar: "12px",
    fontFamily: "Arial, sans-serif",
    headingFontFamily: "Arial, sans-serif",
    mutedOnPrimary: "rgba(255, 255, 255, 0.76)"
  },
  copy: {},
  layout: {
    homeProductColumns: 1,
    catalogCardDensity: "comfortable",
    topbarTitleAlign: "left"
  }
};
