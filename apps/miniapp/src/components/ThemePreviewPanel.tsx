import type { ReadingTheme } from "@/config/types";

function PreviewOrnament({ theme }: { theme: ReadingTheme }) {
  const accent = theme.colors.accent;
  const border = theme.colors.border;
  const glow = theme.colors.glow;

  if (theme.decorativeStyle === "gold") {
    return (
      <>
        <span className="absolute right-4 top-4 h-20 w-20 rounded-full border opacity-80" style={{ borderColor: accent }} />
        <span className="absolute right-8 top-8 h-12 w-12 rounded-full border opacity-60" style={{ borderColor: border }} />
        <span className="absolute right-3 top-14 h-px w-24 -rotate-12" style={{ background: border }} />
      </>
    );
  }

  if (theme.decorativeStyle === "love") {
    return (
      <>
        <span className="absolute right-5 top-5 h-12 w-12 rounded-full" style={{ background: glow }} />
        <span className="absolute right-9 top-5 h-12 w-12 rounded-full" style={{ background: theme.colors.surface }} />
        <span className="absolute right-8 top-20 h-9 w-9 rotate-45 rounded-[14px]" style={{ background: glow }} />
      </>
    );
  }

  if (theme.decorativeStyle === "velvet") {
    return (
      <>
        <span className="absolute left-5 top-4 h-24 w-px" style={{ background: border }} />
        <span className="absolute right-6 top-4 h-20 w-8 rounded-full blur-sm" style={{ background: glow }} />
        <span className="absolute right-8 top-10 h-14 w-4 rounded-full" style={{ background: accent }} />
      </>
    );
  }

  if (theme.decorativeStyle === "dream") {
    return (
      <>
        <span className="absolute right-4 top-4 h-20 w-20 rounded-full border border-dashed" style={{ borderColor: accent }} />
        <span className="absolute right-9 top-9 h-10 w-10 rounded-full border" style={{ borderColor: border }} />
        <span className="absolute right-14 top-3 h-2 w-2 rounded-full" style={{ background: accent }} />
      </>
    );
  }

  return (
    <>
      <span className="absolute -right-4 top-6 h-16 w-28 rounded-full blur-md" style={{ background: glow }} />
      <span className="absolute right-6 top-14 h-10 w-20 rounded-full border" style={{ borderColor: "rgba(255,255,255,0.7)" }} />
      <span className="absolute left-4 top-4 h-10 w-20 rounded-full" style={{ background: "rgba(255,255,255,0.58)" }} />
    </>
  );
}

export function ThemePreviewPanel({
  theme,
  selected
}: {
  theme: ReadingTheme;
  selected: boolean;
}) {
  const dark = theme.decorativeStyle === "gold" || theme.decorativeStyle === "velvet";
  const miniHeroRadius = theme.decorativeStyle === "velvet" ? "8px" : theme.cardStyle.radius;

  return (
    <span
      className="relative block overflow-hidden border p-4 text-left transition"
      style={{
        color: theme.colors.text,
        background: theme.backgroundStyle.image,
        borderColor: selected ? theme.colors.accent : theme.colors.border,
        borderRadius: theme.cardStyle.radius,
        boxShadow: selected ? theme.buttonStyle.shadow : theme.cardStyle.shadow
      }}
    >
      <PreviewOrnament theme={theme} />

      <span className="relative z-10 block">
        <span className="mb-4 flex items-start justify-between gap-3">
          <span>
            <span className="block text-lg font-semibold">{theme.name}</span>
            <span className="mt-1 block text-xs font-semibold leading-5" style={{ color: theme.colors.accent }}>
              {theme.mood}
            </span>
          </span>
          {selected ? (
            <span
              className="rounded-full px-3 py-1 text-xs font-bold"
              style={{ background: theme.buttonStyle.background, color: theme.colors.accentText }}
            >
              Сейчас
            </span>
          ) : null}
        </span>

        <span
          className="mb-3 block border p-3"
          style={{
            background: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: miniHeroRadius
          }}
        >
          <span className="block text-xs font-semibold" style={{ color: theme.colors.accent }}>
            Мини-разбор
          </span>
          <span className={`mt-1 block ${theme.decorativeStyle === "velvet" ? "text-xl" : "text-base"} font-semibold`}>
            Небо отвечает мягко
          </span>
        </span>

        <span className="grid grid-cols-[1fr_auto] items-end gap-3">
          <span
            className="block border p-3 text-xs leading-5"
            style={{
              background: theme.colors.surfaceSoft,
              borderColor: theme.colors.border,
              borderRadius: theme.cardStyle.radius,
              color: theme.colors.mutedText
            }}
          >
            Карта настроения, главный вывод и ближайший шаг.
          </span>
          <span
            className="block min-w-20 px-3 py-3 text-center text-xs font-bold"
            style={{
              background: theme.buttonStyle.background,
              borderRadius: theme.buttonStyle.radius,
              boxShadow: theme.buttonStyle.shadow,
              color: theme.colors.accentText
            }}
          >
            Начать
          </span>
        </span>

        <span
          className="mt-3 grid grid-cols-5 gap-1 border p-1"
          style={{
            background: dark ? "rgba(0,0,0,0.18)" : "rgba(255,255,255,0.38)",
            borderColor: theme.colors.border,
            borderRadius: theme.navStyle.radius
          }}
        >
          {Array.from({ length: 5 }).map((_, index) => (
            <span
              key={index}
              className="h-4"
              style={{
                background: index === 1 ? theme.buttonStyle.background : theme.colors.surface,
                borderRadius: theme.navStyle.itemRadius
              }}
            />
          ))}
        </span>
      </span>
    </span>
  );
}
