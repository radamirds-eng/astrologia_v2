import type { MiniAppDesignTokens } from "./types";

export function applyDesignTokens(root: HTMLElement, tokens: MiniAppDesignTokens) {
  root.style.setProperty("--miniapp-bg", tokens.background);
  root.style.setProperty("--miniapp-surface", tokens.surface);
  root.style.setProperty("--miniapp-surface-soft", tokens.surfaceSoft);
  root.style.setProperty("--miniapp-text", tokens.text);
  root.style.setProperty("--miniapp-muted", tokens.mutedText);
  root.style.setProperty("--miniapp-border", tokens.border);
  root.style.setProperty("--miniapp-primary", tokens.primary);
  root.style.setProperty("--miniapp-primary-contrast", tokens.primaryContrast);
  root.style.setProperty("--miniapp-primary-soft", tokens.primarySoft);
  root.style.setProperty("--miniapp-topbar-bg", tokens.topbarBackground);
  root.style.setProperty("--miniapp-bottom-nav-bg", tokens.bottomNavBackground);
  root.style.setProperty("--miniapp-avatar-placeholder", tokens.avatarPlaceholder);
  root.style.setProperty("--miniapp-media-placeholder", tokens.mediaPlaceholder);
  root.style.setProperty("--miniapp-progress-track", tokens.progressTrack);
  root.style.setProperty("--miniapp-loading-dot", tokens.loadingDot);
  root.style.setProperty("--miniapp-shadow-card", tokens.shadowCard);
  root.style.setProperty("--miniapp-shadow-button", tokens.shadowButton);
  root.style.setProperty("--miniapp-radius-card", tokens.radiusCard);
  root.style.setProperty("--miniapp-radius-button", tokens.radiusButton);
  root.style.setProperty("--miniapp-radius-input", tokens.radiusInput);
  root.style.setProperty("--miniapp-radius-badge", tokens.radiusBadge);
  root.style.setProperty("--miniapp-radius-media", tokens.radiusMedia);
  root.style.setProperty("--miniapp-radius-avatar", tokens.radiusAvatar);
  root.style.setProperty("--miniapp-font-family", tokens.fontFamily);
  root.style.setProperty("--miniapp-heading-font-family", tokens.headingFontFamily);
  root.style.setProperty("--miniapp-muted-on-primary", tokens.mutedOnPrimary);

  root.style.setProperty("--app-bg", tokens.background);
  root.style.setProperty(
    "--app-bg-image",
    tokens.background.includes("gradient") ? tokens.background : "none"
  );
  root.style.setProperty("--app-surface", tokens.surface);
  root.style.setProperty("--app-surface-soft", tokens.surfaceSoft);
  root.style.setProperty("--app-text", tokens.text);
  root.style.setProperty("--app-muted", tokens.mutedText);
  root.style.setProperty("--app-accent", tokens.primary);
  root.style.setProperty("--app-accent-text", tokens.primaryContrast);
  root.style.setProperty("--app-border", tokens.border);
  root.style.setProperty("--app-glow", tokens.primarySoft);
  root.style.setProperty("--app-card-radius", tokens.radiusCard);
  root.style.setProperty("--app-card-border-width", "1px");
  root.style.setProperty("--app-card-shadow", tokens.shadowCard);
  root.style.setProperty("--app-nav-radius", tokens.radiusCard);
  root.style.setProperty("--app-nav-item-radius", tokens.radiusButton);
  root.style.setProperty("--app-nav-shadow", tokens.shadowCard);
  root.style.setProperty("--app-button-radius", tokens.radiusButton);
  root.style.setProperty("--app-button-bg", tokens.primary);
  root.style.setProperty("--app-button-shadow", tokens.shadowButton);

  root.style.setProperty("--wf-bg", tokens.background);
  root.style.setProperty("--wf-surface", tokens.surface);
  root.style.setProperty("--wf-border", tokens.border);
  root.style.setProperty("--wf-text", tokens.text);
  root.style.setProperty("--wf-muted", tokens.mutedText);
  root.style.setProperty("--wf-primary", tokens.primary);
  root.style.setProperty("--wf-primary-contrast", tokens.primaryContrast);
}
