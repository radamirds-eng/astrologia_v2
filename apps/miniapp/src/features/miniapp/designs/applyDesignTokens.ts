import type { MiniAppDesignTokens } from "./types";

const tokenMap: Record<keyof MiniAppDesignTokens, string[]> = {
  background: ["--miniapp-bg", "--wf-bg"],
  surface: ["--miniapp-surface", "--wf-surface"],
  surfaceMuted: ["--miniapp-surface-muted"],
  text: ["--miniapp-text", "--wf-text"],
  mutedText: ["--miniapp-muted", "--wf-muted"],
  border: ["--miniapp-border", "--wf-border"],
  primary: ["--miniapp-primary", "--wf-primary"],
  primaryContrast: ["--miniapp-primary-contrast", "--wf-primary-contrast"],
  topbarBackground: ["--miniapp-topbar-background"],
  bottomNavBackground: ["--miniapp-bottom-nav-background"],
  activeSurface: ["--miniapp-active-surface"],
  buttonSecondaryBackground: ["--miniapp-button-secondary-background"],
  inputBackground: ["--miniapp-input-background"],
  radiusCard: ["--miniapp-radius-card", "--wf-radius-card"],
  radiusButton: ["--miniapp-radius-button", "--wf-radius-button"],
  radiusInput: ["--miniapp-radius-input", "--wf-radius-input"],
  radiusBadge: ["--miniapp-radius-badge", "--wf-radius-badge"],
  shadowCard: ["--miniapp-shadow-card", "--wf-shadow-card"]
};

export function applyDesignTokens(root: HTMLElement, tokens: MiniAppDesignTokens) {
  (Object.entries(tokenMap) as Array<[keyof MiniAppDesignTokens, string[]]>).forEach(([tokenName, cssVars]) => {
    cssVars.forEach((cssVar) => {
      root.style.setProperty(cssVar, tokens[tokenName]);
    });
  });
}
