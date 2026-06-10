import type { MiniAppDesign } from "../types";

export const cosmicEditorialDesign: MiniAppDesign = {
  id: "cosmic_editorial",
  name: "Cosmic Editorial",
  description: "Dreamy celestial editorial style with gold accents",
  tokens: {
    background:
      "linear-gradient(180deg, #e8dff0 0%, #f5dacc 45%, #d6dff0 100%), radial-gradient(circle at 20% 20%, rgba(93, 87, 128, 0.12), transparent 55%), radial-gradient(circle at 80% 10%, rgba(212, 175, 55, 0.1), transparent 45%)",
    surface: "rgba(255, 255, 255, 0.75)",
    surfaceSoft: "rgba(215, 226, 255, 0.45)",
    text: "#0b1b35",
    mutedText: "#48464e",
    border: "rgba(212, 175, 55, 0.3)",
    primary: "#5d5780",
    primaryContrast: "#ffffff",
    primarySoft: "rgba(93, 87, 128, 0.12)",
    topbarBackground: "rgba(255, 255, 255, 0.72)",
    bottomNavBackground: "rgba(255, 255, 255, 0.82)",
    avatarPlaceholder: "rgba(215, 226, 255, 0.6)",
    mediaPlaceholder: "rgba(215, 226, 255, 0.5)",
    progressTrack: "rgba(93, 87, 128, 0.15)",
    loadingDot: "#5d5780",
    shadowCard: "0 4px 30px rgba(93, 87, 128, 0.08)",
    shadowButton: "0 4px 20px rgba(93, 87, 128, 0.2)",
    radiusCard: "16px",
    radiusButton: "12px",
    radiusInput: "12px",
    radiusBadge: "9999px",
    radiusMedia: "16px",
    radiusAvatar: "12px",
    fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    headingFontFamily: 'Georgia, "Times New Roman", serif',
    mutedOnPrimary: "rgba(255, 255, 255, 0.82)"
  }
};
