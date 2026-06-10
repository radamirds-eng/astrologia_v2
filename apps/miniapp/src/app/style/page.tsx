"use client";

import { getTelegramLaunchContext } from "@/lib/telegram";
import { ThemePreviewPanel } from "@/components/ThemePreviewPanel";
import { PageHeader } from "@/components/ui";
import { trackFunnelEvent } from "@/features/funnel/funnelEvents";
import { useTheme } from "@/features/theme/ThemeProvider";

export default function StylePage() {
  const { theme, themes, setThemeId } = useTheme();

  function chooseTheme(themeId: string) {
    setThemeId(themeId);
    trackFunnelEvent({ name: "style_changed", source: getTelegramLaunchContext().source });
  }

  return (
    <div>
      <PageHeader eyebrow="Стиль" title="Выбери настроение приложения">
        <p>Стиль меняет атмосферу экрана, а путь разбора остается таким же простым.</p>
      </PageHeader>

      <div className="space-y-4">
        {themes.map((item) => {
          const selected = theme.id === item.id;

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => chooseTheme(item.id)}
              className={`w-full text-left transition ${selected ? "scale-[1.01]" : ""}`}
            >
              <ThemePreviewPanel theme={item} selected={selected} />
            </button>
          );
        })}
      </div>
    </div>
  );
}
