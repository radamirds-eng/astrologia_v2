"use client";

import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { getTheme, readingThemes } from "@/config/themes";
import type { ReadingTheme } from "@/config/types";
import { getSelectedThemeId, setSelectedThemeId } from "@/lib/appStorage";

type ThemeContextValue = {
  theme: ReadingTheme;
  themes: ReadingTheme[];
  setThemeId: (themeId: string) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [themeId, setThemeIdState] = useState(readingThemes[0].id);
  const theme = useMemo(() => getTheme(themeId), [themeId]);

  useEffect(() => {
    setThemeIdState(getSelectedThemeId());
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.themeId = theme.id;
    root.dataset.decorativeStyle = theme.decorativeStyle;
    root.style.setProperty("--app-bg", theme.colors.background);
    root.style.setProperty("--app-bg-image", theme.backgroundStyle.image);
    root.style.setProperty("--app-surface", theme.colors.surface);
    root.style.setProperty("--app-surface-soft", theme.colors.surfaceSoft);
    root.style.setProperty("--app-text", theme.colors.text);
    root.style.setProperty("--app-muted", theme.colors.mutedText);
    root.style.setProperty("--app-accent", theme.colors.accent);
    root.style.setProperty("--app-accent-text", theme.colors.accentText);
    root.style.setProperty("--app-border", theme.colors.border);
    root.style.setProperty("--app-glow", theme.colors.glow);
    root.style.setProperty("--app-card-radius", theme.cardStyle.radius);
    root.style.setProperty("--app-card-border-width", theme.cardStyle.borderWidth);
    root.style.setProperty("--app-card-shadow", theme.cardStyle.shadow);
    root.style.setProperty("--app-nav-radius", theme.navStyle.radius);
    root.style.setProperty("--app-nav-item-radius", theme.navStyle.itemRadius);
    root.style.setProperty("--app-nav-shadow", theme.navStyle.shadow);
    root.style.setProperty("--app-button-radius", theme.buttonStyle.radius);
    root.style.setProperty("--app-button-bg", theme.buttonStyle.background);
    root.style.setProperty("--app-button-shadow", theme.buttonStyle.shadow);
  }, [theme]);

  function setThemeId(nextThemeId: string) {
    setThemeIdState(nextThemeId);
    setSelectedThemeId(nextThemeId);
  }

  return (
    <ThemeContext.Provider value={{ theme, themes: readingThemes, setThemeId }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const value = useContext(ThemeContext);

  if (!value) {
    throw new Error("useTheme must be used inside ThemeProvider");
  }

  return value;
}
