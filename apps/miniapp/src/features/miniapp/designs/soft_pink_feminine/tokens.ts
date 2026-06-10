import type { MiniAppDesign } from "../types";

export const softPinkFeminineDesign: MiniAppDesign = {
  id: "soft_pink_feminine",
  name: "Soft Pink Feminine",
  description: "Warm blush feminine style with pill buttons and glass cards",
  tokens: {
    background: "radial-gradient(circle at 30% 10%, rgba(244, 220, 228, 0.5) 0%, #fef8fa 55%)",
    surface: "rgba(255, 255, 255, 0.82)",
    surfaceSoft: "#f8f2f4",
    text: "#1d1b1d",
    mutedText: "#534247",
    border: "rgba(244, 143, 177, 0.35)",
    primary: "#964261",
    primaryContrast: "#ffffff",
    primarySoft: "#f48fb1",
    topbarBackground: "rgba(254, 248, 250, 0.88)",
    bottomNavBackground: "rgba(254, 248, 250, 0.92)",
    avatarPlaceholder: "#f8f2f4",
    mediaPlaceholder: "rgba(244, 220, 228, 0.6)",
    progressTrack: "rgba(150, 66, 97, 0.15)",
    loadingDot: "#964261",
    shadowCard: "0 4px 20px rgba(150, 66, 97, 0.14)",
    shadowButton: "0 8px 20px rgba(150, 66, 97, 0.22)",
    radiusCard: "16px",
    radiusButton: "9999px",
    radiusInput: "12px",
    radiusBadge: "9999px",
    radiusMedia: "16px",
    radiusAvatar: "16px",
    fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    headingFontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    mutedOnPrimary: "rgba(255, 255, 255, 0.88)"
  }
};
