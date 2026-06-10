"use client";

import { useEffect, useState } from "react";
import { getTheme } from "@/config/themes";
import type { ReadingResult, UserProfile } from "@/config/types";
import { trackFunnelEvent } from "@/features/funnel/funnelEvents";
import { localProfileRepository } from "@/features/profile/localProfileRepository";
import { localReadingRepository } from "@/features/reading/localReadingRepository";
import { getTelegramLaunchContext } from "@/lib/telegram";
import { Card, PageHeader, PrimaryLink, SecondaryLink, SectionTitle } from "@/components/ui";

function contactLabel(method?: string) {
  if (method === "telegram") return "Telegram";
  if (method === "email") return "Email позже";
  return "Можно добавить позже";
}

export default function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [latestReading, setLatestReading] = useState<ReadingResult | null>(null);

  useEffect(() => {
    const context = getTelegramLaunchContext();
    const nextProfile = localProfileRepository.updateTelegramContext(context);
    trackFunnelEvent({ name: "profile_viewed", source: context.source });
    setProfile(nextProfile);
    setLatestReading(localReadingRepository.listSavedReadings()[0] ?? localReadingRepository.getCurrentResult());
  }, []);

  const birthData = profile?.birthData;
  const theme = getTheme(profile?.selectedThemeId);

  return (
    <div>
      <PageHeader eyebrow="Профиль" title="Твое пространство">
        <p>Здесь хранится самое нужное для разборов и мягких напоминаний.</p>
      </PageHeader>

      <div className="space-y-4">
        <Card>
          <SectionTitle>{profile?.displayName ? profile.displayName : "Профиль"}</SectionTitle>
          <p className="mt-3 text-sm leading-6 text-[var(--app-muted)]">
            Источник: {profile?.source === "telegram" || profile?.telegram ? "Telegram" : "Web"}
          </p>
        </Card>

        <Card>
          <SectionTitle>Данные рождения</SectionTitle>
          {birthData ? (
            <dl className="mt-3 space-y-2 text-sm leading-6 text-[var(--app-muted)]">
              <div className="flex justify-between gap-4"><dt>Имя</dt><dd className="text-right text-[var(--app-text)]">{birthData.name}</dd></div>
              <div className="flex justify-between gap-4"><dt>Дата</dt><dd className="text-right text-[var(--app-text)]">{birthData.birthDate}</dd></div>
              <div className="flex justify-between gap-4"><dt>Время</dt><dd className="text-right text-[var(--app-text)]">{birthData.birthTime ?? "Можно добавить позже"}</dd></div>
              <div className="flex justify-between gap-4"><dt>Место</dt><dd className="text-right text-[var(--app-text)]">{birthData.birthPlace ?? "Можно добавить позже"}</dd></div>
            </dl>
          ) : (
            <div className="mt-3 space-y-4">
              <p className="text-sm leading-6 text-[var(--app-muted)]">После первого разбора здесь появится краткая запись.</p>
              <PrimaryLink href="/reading?mode=free-start">Добавить через разбор</PrimaryLink>
            </div>
          )}
        </Card>

        <Card>
          <SectionTitle>Стиль</SectionTitle>
          <p className="mt-3 text-sm leading-6 text-[var(--app-muted)]">Сейчас выбран: {theme.name}</p>
        </Card>

        <Card>
          <SectionTitle>Связь и напоминания</SectionTitle>
          <dl className="mt-3 space-y-2 text-sm leading-6 text-[var(--app-muted)]">
            <div className="flex justify-between gap-4"><dt>Контакт</dt><dd className="text-right text-[var(--app-text)]">{contactLabel(profile?.contactMethod)}</dd></div>
            <div className="flex justify-between gap-4"><dt>Напоминания</dt><dd className="text-right text-[var(--app-text)]">{profile?.notificationsEnabled ? "Включены" : "Выключены"}</dd></div>
          </dl>
        </Card>

        <Card className="space-y-4">
          <SectionTitle>Последний разбор</SectionTitle>
          {latestReading ? (
            <>
              <p className="text-sm leading-6 text-[var(--app-muted)]">{latestReading.titleRu}</p>
              <SecondaryLink href={`/reading/result/${latestReading.id}`}>Открыть разбор</SecondaryLink>
            </>
          ) : (
            <>
              <p className="text-sm leading-6 text-[var(--app-muted)]">Здесь появится быстрый переход после первого разбора.</p>
              <SecondaryLink href="/reading?mode=free-start">Начать первый разбор</SecondaryLink>
            </>
          )}
        </Card>
      </div>
    </div>
  );
}
