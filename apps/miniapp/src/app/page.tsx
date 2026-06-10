"use client";

import { useEffect, useState } from "react";
import { appConfig } from "@/config/app";
import { getReadingMode } from "@/config/readingModes";
import type { ReadingResult, TelegramLaunchContext } from "@/config/types";
import { trackFunnelEvent } from "@/features/funnel/funnelEvents";
import { localProfileRepository } from "@/features/profile/localProfileRepository";
import { localReadingRepository } from "@/features/reading/localReadingRepository";
import { useTheme } from "@/features/theme/ThemeProvider";
import { getTelegramLaunchContext, maybeExpandTelegramWebApp, maybeReadyTelegramWebApp } from "@/lib/telegram";
import { Card, PageHeader, PrimaryLink, SecondaryLink, SectionTitle, ThemedHeroPanel } from "@/components/ui";

export default function HomePage() {
  const { theme } = useTheme();
  const [latestReading, setLatestReading] = useState<ReadingResult | null>(null);
  const [launchContext, setLaunchContext] = useState<TelegramLaunchContext | null>(null);
  const freeMode = getReadingMode("free-start");

  useEffect(() => {
    const context = getTelegramLaunchContext();
    maybeReadyTelegramWebApp();
    maybeExpandTelegramWebApp();
    localProfileRepository.updateTelegramContext(context);
    trackFunnelEvent({ name: "app_opened", source: context.source });
    setLaunchContext(context);
    setLatestReading(localReadingRepository.listSavedReadings()[0] ?? null);
  }, []);

  return (
    <div className="flex flex-1 flex-col">
      <ThemedHeroPanel>
        <PageHeader eyebrow={appConfig.creator} title={appConfig.name}>
          <p>{appConfig.tagline}. Начни с первого разбора и сохрани то, что откликнется.</p>
          {launchContext?.isTelegram ? <p className="text-sm font-semibold text-[var(--app-accent)]">Открыто из Telegram</p> : null}
          <p className="text-sm font-semibold text-[var(--app-accent)]">{theme.heroTone}</p>
        </PageHeader>
      </ThemedHeroPanel>

      <div className="space-y-4">
        <PrimaryLink href="/reading?mode=free-start">{freeMode.primaryCtaRu}</PrimaryLink>

        <Card>
          <div className="mb-3 flex items-center justify-between gap-3">
            <SectionTitle>Последний разбор</SectionTitle>
            {latestReading ? <span className="text-xs font-semibold text-[var(--app-accent)]">Сохранен</span> : null}
          </div>

          {latestReading ? (
            <div className="space-y-4">
              <p className="text-sm font-semibold">{latestReading.titleRu}</p>
              <p className="text-sm leading-6 text-[var(--app-muted)]">{latestReading.summaryRu}</p>
              <SecondaryLink href={`/reading/result/${latestReading.id}`}>Открыть разбор</SecondaryLink>
            </div>
          ) : (
            <div className="space-y-4">
              <p className="text-sm leading-6 text-[var(--app-muted)]">{freeMode.emptyStateRu} После сохранения он появится здесь.</p>
              <SecondaryLink href="/reading?mode=free-start">Начать первый разбор</SecondaryLink>
            </div>
          )}
        </Card>

        <Card className="space-y-3">
          <SectionTitle>Выбрать другое направление</SectionTitle>
          <p className="text-sm leading-6 text-[var(--app-muted)]">Можно посмотреть личность, деньги, отношения или легкую совместимость.</p>
          <SecondaryLink href="/reading">Выбрать направление разбора</SecondaryLink>
        </Card>
      </div>
    </div>
  );
}
