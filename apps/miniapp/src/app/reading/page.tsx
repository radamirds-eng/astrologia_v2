"use client";

import { FormEvent, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { defaultReadingModeId, getReadingMode, readingModes } from "@/config/readingModes";
import type { BirthData, ContactMethod, ReadingModeId, TelegramLaunchContext } from "@/config/types";
import { trackFunnelEvent } from "@/features/funnel/funnelEvents";
import { localProfileRepository } from "@/features/profile/localProfileRepository";
import { localReadingRepository } from "@/features/reading/localReadingRepository";
import { getTelegramLaunchContext } from "@/lib/telegram";
import { Card, PageHeader, ThemedHeroPanel } from "@/components/ui";

const emptyBirthData: BirthData = { name: "", birthDate: "" };

function normalizeModeId(modeId: string | null): ReadingModeId {
  return readingModes.some((mode) => mode.id === modeId) ? (modeId as ReadingModeId) : defaultReadingModeId;
}

function PersonFields({
  title,
  value,
  onChange
}: {
  title?: string;
  value: BirthData;
  onChange: (value: BirthData) => void;
}) {
  return (
    <div className="space-y-4">
      {title ? <p className="text-sm font-semibold text-[var(--app-accent)]">{title}</p> : null}
      <label className="block space-y-2">
        <span className="text-sm font-semibold">Имя</span>
        <input
          value={value.name}
          onChange={(event) => onChange({ ...value, name: event.target.value })}
          className="theme-input min-h-12 w-full rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-soft)] px-4 text-[var(--app-text)] outline-none"
          placeholder="Как обращаться"
        />
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-semibold">Дата рождения</span>
        <input
          type="date"
          value={value.birthDate}
          onChange={(event) => onChange({ ...value, birthDate: event.target.value })}
          className="theme-input min-h-12 w-full rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-soft)] px-4 text-[var(--app-text)] outline-none"
        />
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-semibold">Время рождения</span>
        <input
          type="time"
          value={value.birthTime ?? ""}
          onChange={(event) => onChange({ ...value, birthTime: event.target.value || undefined })}
          className="theme-input min-h-12 w-full rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-soft)] px-4 text-[var(--app-text)] outline-none"
        />
        <span className="text-xs text-[var(--app-muted)]">Можно оставить пустым.</span>
      </label>
      <label className="block space-y-2">
        <span className="text-sm font-semibold">Место рождения</span>
        <input
          value={value.birthPlace ?? ""}
          onChange={(event) => onChange({ ...value, birthPlace: event.target.value || undefined })}
          className="theme-input min-h-12 w-full rounded-2xl border border-[var(--app-border)] bg-[var(--app-surface-soft)] px-4 text-[var(--app-text)] outline-none"
          placeholder="Город, если хочешь добавить"
        />
      </label>
    </div>
  );
}

function ReadingForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [modeId, setModeId] = useState<ReadingModeId>(() => normalizeModeId(searchParams.get("mode")));
  const [birthData, setBirthData] = useState<BirthData>(emptyBirthData);
  const [secondPerson, setSecondPerson] = useState<BirthData>(emptyBirthData);
  const [contactMethod, setContactMethod] = useState<ContactMethod>("none");
  const [showMissing, setShowMissing] = useState(false);
  const [launchContext, setLaunchContext] = useState<TelegramLaunchContext | null>(null);
  const initialModeId = useRef(modeId);
  const selectedMode = useMemo(() => getReadingMode(modeId), [modeId]);

  useEffect(() => {
    const context = getTelegramLaunchContext();
    setLaunchContext(context);
    localProfileRepository.updateTelegramContext(context);
    trackFunnelEvent({ name: "reading_started", source: context.source, readingModeId: initialModeId.current });
  }, []);

  function selectMode(nextModeId: ReadingModeId) {
    setModeId(nextModeId);
    const source = launchContext?.source ?? getTelegramLaunchContext().source;
    trackFunnelEvent({ name: "reading_mode_viewed", source, readingModeId: nextModeId });
  }

  function isValid() {
    if (!birthData.name.trim() || !birthData.birthDate) {
      return false;
    }
    if (selectedMode.requiresSecondPerson && (!secondPerson.name.trim() || !secondPerson.birthDate)) {
      return false;
    }
    return true;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!isValid()) {
      setShowMissing(true);
      return;
    }

    const context = launchContext ?? getTelegramLaunchContext();
    const cleanBirthData: BirthData = {
      name: birthData.name.trim(),
      birthDate: birthData.birthDate,
      birthTime: birthData.birthTime || undefined,
      birthPlace: birthData.birthPlace?.trim() || undefined
    };
    const cleanSecondPerson: BirthData = {
      name: secondPerson.name.trim(),
      birthDate: secondPerson.birthDate,
      birthTime: secondPerson.birthTime || undefined,
      birthPlace: secondPerson.birthPlace?.trim() || undefined
    };

    const draft = localReadingRepository.createDraftRequest({
      modeId,
      source: context.source,
      birthData: cleanBirthData,
      compatibilityData: selectedMode.requiresSecondPerson
        ? { firstPerson: cleanBirthData, secondPerson: cleanSecondPerson }
        : undefined,
      contactMethod,
      telegram: context.user
    });
    const submitted = localReadingRepository.submitReadingRequest(draft);
    trackFunnelEvent({
      name: "reading_submitted",
      source: context.source,
      readingModeId: modeId,
      readingRequestId: submitted.id
    });

    router.push("/reading/loading");
  }

  return (
    <div>
      <ThemedHeroPanel>
        <PageHeader eyebrow="Разбор" title="Выбери направление разбора">
          <p>Можно начать с бесплатного разбора или выбрать тему, которая сейчас ближе.</p>
        </PageHeader>
      </ThemedHeroPanel>

      <div className="space-y-4">
        <Card className="space-y-4">
          <p className="text-sm font-semibold">Направление разбора</p>
          <div className="grid gap-3">
            {readingModes.map((mode) => (
              <button
                key={mode.id}
                type="button"
                onClick={() => selectMode(mode.id)}
                className={`theme-choice rounded-2xl border px-4 py-3 text-left transition ${
                  modeId === mode.id ? "border-[var(--app-accent)] bg-[var(--app-surface-soft)]" : "border-[var(--app-border)] bg-transparent"
                }`}
              >
                <span className="block text-sm font-semibold">{mode.titleRu}</span>
                <span className="mt-1 block text-xs leading-5 text-[var(--app-muted)]">{mode.descriptionRu}</span>
              </button>
            ))}
          </div>
        </Card>

        <Card>
          <form className="space-y-5" onSubmit={handleSubmit}>
            <PersonFields value={birthData} onChange={setBirthData} title={selectedMode.requiresSecondPerson ? "Первый человек" : undefined} />

            {selectedMode.requiresSecondPerson ? (
              <div className="border-t border-[var(--app-border)] pt-5">
                <PersonFields value={secondPerson} onChange={setSecondPerson} title="Второй человек" />
              </div>
            ) : null}

            <fieldset className="space-y-3">
              <legend className="text-sm font-semibold">Как сохранить доступ</legend>
              <div className="grid gap-2">
                {[
                  ["telegram", "Telegram"],
                  ["email", "Email позже"],
                  ["none", "Пропустить сейчас"]
                ].map(([value, label]) => (
                  <label key={value} className="flex items-center gap-3 rounded-2xl border border-[var(--app-border)] px-4 py-3">
                    <input
                      type="radio"
                      name="contactMethod"
                      checked={contactMethod === value}
                      onChange={() => setContactMethod(value as ContactMethod)}
                      className="h-4 w-4 accent-[var(--app-accent)]"
                    />
                    <span className="text-sm font-semibold">{label}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            {showMissing ? (
              <p className="rounded-2xl bg-[var(--app-surface-soft)] px-4 py-3 text-sm text-[var(--app-muted)]">
                Добавь имя и дату рождения, и разбор можно будет начать.
              </p>
            ) : null}

            <button
              type="submit"
              className="theme-button theme-button-primary min-h-12 w-full rounded-[var(--app-button-radius)] bg-[var(--app-button-bg)] px-5 text-sm font-bold text-[var(--app-accent-text)] shadow-[var(--app-button-shadow)]"
            >
              {selectedMode.primaryCtaRu}
            </button>
          </form>
        </Card>
      </div>
    </div>
  );
}

export default function ReadingPage() {
  return (
    <Suspense fallback={null}>
      <ReadingForm />
    </Suspense>
  );
}
