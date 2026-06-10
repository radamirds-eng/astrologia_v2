export type MiniAppDesignTokens = {
  background: string;
  surface: string;
  surfaceMuted: string;
  text: string;
  mutedText: string;
  border: string;
  primary: string;
  primaryContrast: string;
  topbarBackground: string;
  bottomNavBackground: string;
  activeSurface: string;
  buttonSecondaryBackground: string;
  inputBackground: string;
  radiusCard: string;
  radiusButton: string;
  radiusInput: string;
  radiusBadge: string;
  shadowCard: string;
};

export type MiniAppDesign = {
  id: string;
  name: string;
  description: string;
  tokens: MiniAppDesignTokens;
};
