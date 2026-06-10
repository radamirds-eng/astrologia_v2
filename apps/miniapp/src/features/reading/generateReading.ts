import type { ReadingBlock, ReadingMode, ReadingRequest, ReadingResult } from "@/config/types";
import { createId } from "@/lib/storage";

const focusNames = {
  personality: "личности",
  money: "деньгах",
  relationships: "отношениях",
  general: "общей картине"
};

function formatTitle(template: string, request: ReadingRequest) {
  const name = request.compatibilityData
    ? `${request.compatibilityData.firstPerson.name} и ${request.compatibilityData.secondPerson.name}`
    : request.birthData.name;
  return template.replace("{name}", name);
}

function block(
  id: string,
  titleRu: string,
  bodyRu: string,
  order: number,
  accessLevel: ReadingBlock["accessLevel"] = "free",
  isLocked = false
): ReadingBlock {
  return {
    id,
    titleRu,
    bodyRu,
    tone: accessLevel === "locked" ? "soft-locked" : accessLevel === "preview" ? "preview" : "supportive",
    accessLevel,
    order,
    isLocked,
    unlockHintRu: isLocked ? "Глубокий слой можно будет открыть позже, когда появится полный разбор." : undefined
  };
}

function singlePersonBlocks(request: ReadingRequest, mode: ReadingMode): ReadingBlock[] {
  const { birthData } = request;
  const timeText = birthData.birthTime ? "Точное время добавляет разбору больше нюансов." : "Даже без точного времени уже виден главный ритм.";
  const placeText = birthData.birthPlace ? ` Место рождения мягко добавляет оттенок: ${birthData.birthPlace}.` : "";
  const moneyAccess = mode.focus === "money" ? "free" : mode.resultDepth === "extended" ? "preview" : "locked";
  const relationshipsAccess = mode.focus === "relationships" ? "free" : mode.resultDepth === "extended" ? "preview" : "locked";

  return [
    block(
      "main-insight",
      "Главный вывод",
      `${birthData.name}, сейчас твой разбор про спокойную ясность в ${focusNames[mode.focus]}. Внутри уже есть опора, и она лучше раскрывается через мягкие, честные шаги. ${timeText}${placeText}`,
      1
    ),
    block(
      "inner-pattern",
      "Внутренний ритм",
      "Твой ритм становится сильнее, когда рядом есть пространство, красота и ощущение выбора. Не нужно торопить себя: важное созревает постепенно.",
      2
    ),
    block(
      "personality",
      "Личность",
      "В тебе хорошо работает сочетание чувствительности и внутренней собранности. Ты замечаешь детали, но лучше раскрываешься там, где не нужно постоянно защищаться.",
      3
    ),
    block(
      "money",
      "Деньги",
      moneyAccess === "locked"
        ? "В теме денег уже виден первый ориентир: тебе подходят ясные договоренности и небольшие уверенные шаги. Глубже можно будет разобрать привычки выбора позже."
        : "Денежный ритм мягче раскрывается через аккуратность, понятные границы и решения, которые не забирают тепло. Сейчас полезно выбирать не самый громкий путь, а самый устойчивый.",
      4,
      moneyAccess,
      moneyAccess === "locked"
    ),
    block(
      "relationships",
      "Отношения",
      relationshipsAccess === "locked"
        ? "В отношениях уже заметна важная тема: тебе нужен бережный контакт и простые слова. Более тонкий слой можно будет раскрыть в полном направлении."
        : "В близости важны честность, мягкие границы и возможность говорить без давления. Там, где тебя слышат спокойно, появляется больше доверия.",
      5,
      relationshipsAccess,
      relationshipsAccess === "locked"
    ),
    block(
      "next-step",
      "Ближайший шаг",
      "Выбери один тихий шаг на сегодня: записать желание, завершить маленькое дело или дать себе паузу перед важным ответом.",
      6
    ),
    block(
      "full-reading-hint",
      "Что откроется глубже",
      "Позже здесь можно будет увидеть больше связей: периоды, повторяющиеся темы, сильные стороны и мягкие рекомендации по выбранному направлению.",
      7,
      "locked",
      true
    )
  ];
}

function compatibilityBlocks(request: ReadingRequest): ReadingBlock[] {
  const pair = request.compatibilityData;
  const firstName = pair?.firstPerson.name ?? request.birthData.name;
  const secondName = pair?.secondPerson.name ?? "второй человек";

  return [
    block(
      "main-insight",
      "Главный вывод",
      `${firstName} и ${secondName}, ваш общий ритм держится на внимании к словам и настроению друг друга. В этой связи важно не угадывать, а мягко прояснять.` ,
      1
    ),
    block(
      "pair-rhythm",
      "Общий ритм пары",
      "Между вами лучше всего работает спокойное сближение: когда есть время услышать себя и другого без спешки.",
      2
    ),
    block(
      "connection-strength",
      "Сильная сторона связи",
      "Сильная сторона пары в том, что даже разные реакции могут дополнять друг друга, если не превращать различия в спор.",
      3
    ),
    block(
      "gentle-place",
      "Где важно быть бережнее",
      "Бережнее стоит быть в моментах, где один хочет быстрого ответа, а другому нужно время. Здесь помогает простая договоренность без давления.",
      4
    ),
    block(
      "next-step-pair",
      "Ближайший шаг для двоих",
      "Выберите один короткий разговор без задачи все решить. Пусть это будет место, где каждый говорит о себе, а не оценивает другого.",
      5
    ),
    block(
      "full-reading-hint",
      "Что откроется глубже",
      "Позже можно будет подробнее увидеть эмоциональные ритмы, точки силы пары и темы, где особенно важна забота.",
      6,
      "locked",
      true
    )
  ];
}

export function generateReading(request: ReadingRequest, mode: ReadingMode): ReadingResult {
  const timestamp = new Date().toISOString();
  const blocks = mode.requiresSecondPerson ? compatibilityBlocks(request) : singlePersonBlocks(request, mode);
  const titleRu = formatTitle(mode.resultTitleTemplateRu, request);

  return {
    id: createId("reading"),
    requestId: request.id,
    modeId: mode.id,
    focus: mode.focus,
    status: "ready",
    accessLevel: mode.accessLevel,
    titleRu,
    subtitleRu: mode.emotionalPromiseRu,
    summaryRu: blocks[0]?.bodyRu ?? "Разбор готов и уже ждет тебя.",
    blocks,
    actions: [
      { id: "save", labelRu: "Сохранить разбор", type: "save" },
      { id: "view-readings", labelRu: "Мои разборы", type: "view-readings", target: "/readings" },
      { id: "start-new", labelRu: "Начать другой разбор", type: "start-new", target: "/reading" },
      { id: "open-full", labelRu: "Вернуться к глубине позже", type: "open-full" }
    ],
    createdAt: timestamp,
    updatedAt: timestamp,
    saved: false
  };
}
