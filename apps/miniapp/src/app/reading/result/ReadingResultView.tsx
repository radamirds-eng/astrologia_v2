"use client";

import { useState } from "react";
import { getReadingMode } from "@/config/readingModes";
import type { ReadingResult, ReadingSource } from "@/config/types";
import { trackFunnelEvent } from "@/features/funnel/funnelEvents";
import { localProfileRepository } from "@/features/profile/localProfileRepository";
import { localReadingRepository } from "@/features/reading/localReadingRepository";
import { useTheme } from "@/features/theme/ThemeProvider";
import { getTelegramLaunchContext } from "@/lib/telegram";
import { Card, PageHeader, PrimaryLink, SecondaryLink, SectionTitle, ThemedHeroPanel } from "@/components/ui";

function statusLabel(result: ReadingResult) {
  return result.saved ? "Сохранен" : "Готов";
}

function resolveSaveSource(result: ReadingResult): ReadingSource {
  const request = localReadingRepository.getCurrentRequest();
  if (request?.id === result.requestId) {
    return request.source;
  }

  const profile = localProfileRepository.getProfile();
  if (profile.source && profile.source !== "unknown") {
    return profile.source;
  }

  const telegramContext = getTelegramLaunchContext();
  if (telegramContext.source && telegramContext.source !== "unknown") {
    return telegramContext.source;
  }

  return "web";
}

export function ReadingResultView({
  result,
  onSaved
}: {
  result: ReadingResult | null;
  onSaved: (result: ReadingResult) => void;
  onMissing?: () => void;
}) {
  const { theme } = useTheme();
  const [saved, setSaved] = useState(Boolean(result?.saved));

  if (!result) {
    return (
      <div>
        <PageHeader eyebrow="Разбор" title="Разбор пока не найден">
          <p>Можно начать новый разбор, и он появится здесь сразу после подготовки.</p>
        </PageHeader>
        <Card className="space-y-4">
          <SectionTitle>Начать заново</SectionTitle>
          <p className="text-sm leading-6 text-[var(--app-muted)]">Выбери направление и добавь данные рождения.</p>
          <PrimaryLink href="/reading">Начать разбор</PrimaryLink>
        </Card>
      </div>
    );
  }

  const mode = getReadingMode(result.modeId);
  const visibleBlocks = result.blocks.filter((block) => !block.isLocked && block.accessLevel !== "locked");
  const lockedBlocks = result.blocks.filter((block) => block.isLocked || block.accessLevel === "locked");

  function handleSave() {
    if (!result) {
      return;
    }
    const savedResult = localReadingRepository.saveReading(result);
    trackFunnelEvent({
      name: "reading_saved",
      source: resolveSaveSource(result),
      readingModeId: result.modeId,
      readingRequestId: result.requestId,
      readingResultId: result.id
    });
    setSaved(true);
    onSaved(savedResult);
  }

  return (
    <div>
      <ThemedHeroPanel>
        <PageHeader eyebrow={mode.shortTitleRu} title={result.titleRu}>
          <p>{result.subtitleRu}</p>
          <p className="text-sm font-semibold text-[var(--app-accent)]">{statusLabel(result)} · {theme.resultTone}</p>
        </PageHeader>
      </ThemedHeroPanel>

      <div className="space-y-4">
        <Card>
          <SectionTitle>Коротко</SectionTitle>
          <p className="mt-3 text-sm leading-6 text-[var(--app-muted)]">{result.summaryRu}</p>
        </Card>

        {visibleBlocks.map((block) => (
          <Card key={block.id}>
            <div className="mb-3 flex items-center justify-between gap-3">
              <SectionTitle>{block.titleRu}</SectionTitle>
              {block.accessLevel === "preview" ? <span className="text-xs font-semibold text-[var(--app-accent)]">Кратко</span> : null}
            </div>
            <p className="text-sm leading-6 text-[var(--app-muted)]">{block.bodyRu}</p>
          </Card>
        ))}

        {lockedBlocks.length > 0 ? (
          <Card className="space-y-3">
            <SectionTitle>Глубже позже</SectionTitle>
            {lockedBlocks.map((block) => (
              <div key={block.id} className="rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-soft)] p-4">
                <p className="text-sm font-semibold">{block.titleRu}</p>
                <p className="mt-2 text-sm leading-6 text-[var(--app-muted)]">{block.bodyRu}</p>
                {block.unlockHintRu ? <p className="mt-2 text-xs text-[var(--app-muted)]">{block.unlockHintRu}</p> : null}
              </div>
            ))}
          </Card>
        ) : null}

        <div className="grid gap-3">
          <button
            type="button"
            onClick={handleSave}
            className="theme-button theme-button-primary min-h-12 rounded-[var(--app-button-radius)] bg-[var(--app-button-bg)] px-5 text-sm font-bold text-[var(--app-accent-text)] shadow-[var(--app-button-shadow)]"
          >
            {saved ? "Разбор сохранен" : "Сохранить разбор"}
          </button>
          <SecondaryLink href="/readings">Мои разборы</SecondaryLink>
          <SecondaryLink href="/reading">Начать другой разбор</SecondaryLink>
          <button
            type="button"
            className="theme-button theme-button-secondary min-h-12 rounded-[var(--app-button-radius)] border border-[var(--app-border)] bg-[var(--app-surface-soft)] px-5 text-sm font-bold"
          >
            Вернуться к глубине позже
          </button>
        </div>
      </div>
    </div>
  );
}
