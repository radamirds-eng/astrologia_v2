"use client";

import { useEffect, useState } from "react";
import { getReadingMode } from "@/config/readingModes";
import type { ReadingResult } from "@/config/types";
import { localReadingRepository } from "@/features/reading/localReadingRepository";
import { Card, PageHeader, PrimaryLink, SecondaryLink, SectionTitle } from "@/components/ui";

export default function ReadingsPage() {
  const [readings, setReadings] = useState<ReadingResult[]>([]);

  useEffect(() => {
    setReadings(localReadingRepository.listSavedReadings());
  }, []);

  function openReading(reading: ReadingResult) {
    localReadingRepository.setCurrentResult(reading);
  }

  return (
    <div>
      <PageHeader eyebrow="Мои разборы" title="Сохраненные разборы">
        <p>Здесь лежат разборы, к которым можно вернуться в спокойный момент.</p>
      </PageHeader>

      {readings.length === 0 ? (
        <Card className="space-y-4">
          <SectionTitle>Пока нет сохраненных разборов</SectionTitle>
          <p className="text-sm leading-6 text-[var(--app-muted)]">Начни первый разбор и сохрани его после просмотра.</p>
          <PrimaryLink href="/reading?mode=free-start">Начать первый разбор</PrimaryLink>
        </Card>
      ) : (
        <div className="space-y-4">
          {readings.map((reading) => {
            const mode = getReadingMode(reading.modeId);
            return (
              <Card key={reading.id} className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <SectionTitle>{reading.titleRu}</SectionTitle>
                    <p className="mt-1 text-xs text-[var(--app-muted)]">{new Date(reading.createdAt).toLocaleDateString("ru-RU")}</p>
                  </div>
                  <span className="rounded-full bg-[var(--app-surface-soft)] px-3 py-1 text-xs font-semibold text-[var(--app-muted)]">
                    {mode.shortTitleRu}
                  </span>
                </div>
                <p className="text-sm leading-6 text-[var(--app-muted)]">{reading.summaryRu}</p>
                <p className="text-xs font-semibold text-[var(--app-accent)]">Сохранен</p>
                <SecondaryLink href={`/reading/result/${reading.id}`} onClick={() => openReading(reading)}>
                  Открыть разбор
                </SecondaryLink>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
