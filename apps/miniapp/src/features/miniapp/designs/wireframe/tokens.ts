import type { MiniAppDesign } from "../types";

export const wireframeDesign: MiniAppDesign = {
  id: "wireframe",
  name: "Wireframe",
  description: "Neutral grayscale structural UI",
  tokens: {
    background: "#f5f3f1",
    surface: "#ffffff",
    surfaceMuted: "#efebea",
    text: "#111111",
    mutedText: "#5f5b58",
    border: "#d8ccc8",
    primary: "#000000",
    primaryContrast: "#ffffff",
    topbarBackground: "rgba(245, 243, 241, 0.96)",
    bottomNavBackground: "rgba(245, 243, 241, 0.98)",
    activeSurface: "#efebea",
    buttonSecondaryBackground: "transparent",
    inputBackground: "#ffffff",
    radiusCard: "16px",
    radiusButton: "8px",
    radiusInput: "8px",
    radiusBadge: "6px",
    shadowCard: "none"
  }
};
