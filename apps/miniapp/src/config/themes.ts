import type { ReadingTheme } from "./types";

export const defaultThemeId = "sky-light";

export const readingThemes: ReadingTheme[] = [
  {
    id: "sky-light",
    name: "Sky Light",
    description: "Легкое утро, чистый воздух и светлое небо.",
    mood: "Воздух, ясность и спокойный утренний ритм.",
    backgroundStyle: {
      image:
        "radial-gradient(circle at 18% 12%, rgba(255,255,255,0.95), transparent 30%), radial-gradient(circle at 88% 18%, rgba(174,211,255,0.45), transparent 26%), linear-gradient(160deg, #f8fbff 0%, #eaf5ff 48%, #f8fbff 100%)"
    },
    cardStyle: {
      radius: "30px",
      borderWidth: "1px",
      shadow: "0 24px 70px rgba(109, 141, 255, 0.16)"
    },
    navStyle: {
      radius: "30px",
      itemRadius: "22px",
      shadow: "0 18px 50px rgba(120, 164, 232, 0.2)"
    },
    buttonStyle: {
      radius: "22px",
      background: "linear-gradient(135deg, #7fa2ff 0%, #5f84f0 100%)",
      shadow: "0 18px 44px rgba(109, 141, 255, 0.24)"
    },
    decorativeStyle: "sky",
    heroTone: "Легкая ясность уже рядом: начни спокойно, без спешки.",
    loadingTone: "Собираем разбор мягко, как утренний свет по краю облака.",
    resultTone: "В этом стиле главный вывод звучит особенно чисто и спокойно.",
    colors: {
      background: "#f3f8ff",
      surface: "rgba(255, 255, 255, 0.84)",
      surfaceSoft: "rgba(226, 240, 255, 0.72)",
      text: "#172033",
      mutedText: "#64748b",
      accent: "#6d8dff",
      accentText: "#ffffff",
      border: "rgba(109, 141, 255, 0.22)",
      glow: "rgba(109, 141, 255, 0.24)"
    }
  },
  {
    id: "dark-cosmic-gold",
    name: "Dark Cosmic Gold",
    description: "Глубокий вечер, золото и спокойное сияние.",
    mood: "Глубина, внутренняя карта и тихая уверенность.",
    backgroundStyle: {
      image:
        "radial-gradient(circle at 20% 12%, rgba(214,168,79,0.22), transparent 24%), radial-gradient(circle at 78% 22%, rgba(91,73,132,0.22), transparent 28%), linear-gradient(150deg, #080711 0%, #15111f 52%, #241a24 100%)"
    },
    cardStyle: {
      radius: "20px",
      borderWidth: "1px",
      shadow: "0 28px 80px rgba(0, 0, 0, 0.36)"
    },
    navStyle: {
      radius: "18px",
      itemRadius: "12px",
      shadow: "0 20px 60px rgba(214, 168, 79, 0.13)"
    },
    buttonStyle: {
      radius: "14px",
      background: "linear-gradient(135deg, #f2cf78 0%, #b9832b 100%)",
      shadow: "0 18px 48px rgba(214, 168, 79, 0.25)"
    },
    decorativeStyle: "gold",
    heroTone: "Твоя внутренняя карта раскрывается глубже, когда вокруг тише.",
    loadingTone: "Проводим тонкие линии между главными темами твоего неба.",
    resultTone: "Здесь разбор звучит как спокойная карта: глубже, точнее, увереннее.",
    colors: {
      background: "#11101a",
      surface: "rgba(31, 28, 42, 0.88)",
      surfaceSoft: "rgba(64, 54, 78, 0.58)",
      text: "#fff7df",
      mutedText: "#c8bfa9",
      accent: "#d6a84f",
      accentText: "#17110a",
      border: "rgba(214, 168, 79, 0.28)",
      glow: "rgba(214, 168, 79, 0.22)"
    }
  },
  {
    id: "pink-soft-love",
    name: "Pink Soft Love",
    description: "Мягкое тепло, нежность и бережный ритм.",
    mood: "Чувства, близость и теплое внимание к себе.",
    backgroundStyle: {
      image:
        "radial-gradient(circle at 18% 18%, rgba(255,255,255,0.9), transparent 25%), radial-gradient(circle at 84% 18%, rgba(255,176,204,0.38), transparent 30%), linear-gradient(150deg, #fff8f5 0%, #ffe7ef 52%, #fff3f8 100%)"
    },
    cardStyle: {
      radius: "34px",
      borderWidth: "1px",
      shadow: "0 24px 64px rgba(223, 111, 159, 0.18)"
    },
    navStyle: {
      radius: "32px",
      itemRadius: "24px",
      shadow: "0 18px 52px rgba(223, 111, 159, 0.2)"
    },
    buttonStyle: {
      radius: "999px",
      background: "linear-gradient(135deg, #f48ab6 0%, #d95b91 100%)",
      shadow: "0 18px 48px rgba(223, 111, 159, 0.26)"
    },
    decorativeStyle: "love",
    heroTone: "Пусть разбор начнется мягко: через чувства, тепло и бережность.",
    loadingTone: "Собираем самые нежные акценты, чтобы они прозвучали ясно.",
    resultTone: "В этом настроении важнее всего слышать себя без давления.",
    colors: {
      background: "#fff1f6",
      surface: "rgba(255, 255, 255, 0.86)",
      surfaceSoft: "rgba(255, 220, 234, 0.7)",
      text: "#341b2a",
      mutedText: "#8b5f72",
      accent: "#df6f9f",
      accentText: "#ffffff",
      border: "rgba(223, 111, 159, 0.24)",
      glow: "rgba(223, 111, 159, 0.24)"
    }
  },
  {
    id: "dark-feminine-luxury",
    name: "Dark Feminine Luxury",
    description: "Бархатный вечер, розовое золото и глубина.",
    mood: "Самоценность, внутренняя сила и тихое преображение.",
    backgroundStyle: {
      image:
        "radial-gradient(circle at 50% -10%, rgba(217,138,177,0.28), transparent 26%), radial-gradient(circle at 80% 24%, rgba(142,80,105,0.24), transparent 24%), linear-gradient(155deg, #090509 0%, #160a16 48%, #2a1024 100%)"
    },
    cardStyle: {
      radius: "12px",
      borderWidth: "1px",
      shadow: "0 30px 90px rgba(0, 0, 0, 0.42)"
    },
    navStyle: {
      radius: "12px",
      itemRadius: "8px",
      shadow: "0 18px 60px rgba(217, 138, 177, 0.16)"
    },
    buttonStyle: {
      radius: "10px",
      background: "linear-gradient(135deg, #f0a8c8 0%, #9e4b72 100%)",
      shadow: "0 18px 56px rgba(217, 138, 177, 0.24)"
    },
    decorativeStyle: "velvet",
    heroTone: "Внутренняя сила часто говорит шепотом, но ее легко узнать.",
    loadingTone: "Зажигаем тихий свет вокруг того, что уже созрело внутри.",
    resultTone: "Этот разбор звучит глубоко: про ценность, выбор и мягкую силу.",
    colors: {
      background: "#140d16",
      surface: "rgba(37, 24, 42, 0.9)",
      surfaceSoft: "rgba(74, 42, 77, 0.56)",
      text: "#fff0f8",
      mutedText: "#d9b8cb",
      accent: "#d98ab1",
      accentText: "#1c0f18",
      border: "rgba(217, 138, 177, 0.28)",
      glow: "rgba(217, 138, 177, 0.24)"
    }
  },
  {
    id: "soft-dreamy-astro",
    name: "Soft Dreamy Astro",
    description: "Сонное небо, лавандовый свет и тихие звезды.",
    mood: "Интуиция, знаки и пастельное космическое настроение.",
    backgroundStyle: {
      image:
        "radial-gradient(circle at 20% 18%, rgba(255,255,255,0.88), transparent 24%), radial-gradient(circle at 78% 12%, rgba(196,175,255,0.45), transparent 30%), linear-gradient(155deg, #faf5ff 0%, #eee7ff 50%, #eaf7ff 100%)"
    },
    cardStyle: {
      radius: "28px",
      borderWidth: "1px",
      shadow: "0 26px 74px rgba(143, 117, 232, 0.18)"
    },
    navStyle: {
      radius: "26px",
      itemRadius: "18px",
      shadow: "0 18px 55px rgba(143, 117, 232, 0.2)"
    },
    buttonStyle: {
      radius: "20px",
      background: "linear-gradient(135deg, #a58cff 0%, #7cc6ee 100%)",
      shadow: "0 18px 50px rgba(143, 117, 232, 0.26)"
    },
    decorativeStyle: "dream",
    heroTone: "Иногда знак приходит тихо: через ощущение, образ или сон.",
    loadingTone: "Собираем мягкие знаки в один понятный небесный рисунок.",
    resultTone: "Здесь больше воздуха для интуиции: прислушайся к первому отклику.",
    colors: {
      background: "#f6f0ff",
      surface: "rgba(255, 255, 255, 0.82)",
      surfaceSoft: "rgba(230, 219, 255, 0.72)",
      text: "#241a3d",
      mutedText: "#73658f",
      accent: "#8f75e8",
      accentText: "#ffffff",
      border: "rgba(143, 117, 232, 0.24)",
      glow: "rgba(143, 117, 232, 0.24)"
    }
  }
];

export function getTheme(themeId?: string) {
  return readingThemes.find((theme) => theme.id === themeId) ?? readingThemes[0];
}
