"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { getReadingMode } from "@/config/readingModes";
import { trackFunnelEvent } from "@/features/funnel/funnelEvents";
import { localReadingRepository } from "@/features/reading/localReadingRepository";
import { useTheme } from "@/features/theme/ThemeProvider";
import { Card, PageHeader } from "@/components/ui";

const steps = ["Смотрим главный ритм", "Собираем важные темы", "Готовим личный вывод"];

export default function LoadingPage() {
  const router = useRouter();
  const { theme } = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const [ready, setReady] = useState(false);
  const request = useMemo(() => (typeof window !== "undefined" ? localReadingRepository.getCurrentRequest() : null), []);
  const generationStartedRef = useRef(false);
  const resultCreatedRef = useRef(false);
  const mode = request ? getReadingMode(request.modeId) : null;

  const createResultOnce = useCallback(() => {
    if (!request || generationStartedRef.current || resultCreatedRef.current) {
      return;
    }

    generationStartedRef.current = true;
    const processingRequest = localReadingRepository.getCurrentRequest() ?? request;
    const result = localReadingRepository.generateLocalResult(processingRequest);
    resultCreatedRef.current = true;
    localReadingRepository.setCurrentResult(result);
    localReadingRepository.completeReadingRequest(request.id);
    trackFunnelEvent({
      name: "reading_ready",
      source: request.source,
      readingModeId: request.modeId,
      readingRequestId: request.id,
      readingResultId: result.id
    });
    setReady(true);
    router.push(`/reading/result/${result.id}`);
  }, [request, router]);

  useEffect(() => {
    if (!request) {
      router.replace("/reading");
      return;
    }

    localReadingRepository.markReadingProcessing(request.id);

    const stepTimer = window.setInterval(() => {
      setActiveStep((current) => Math.min(current + 1, steps.length - 1));
    }, 650);

    const resultTimer = window.setTimeout(() => {
      createResultOnce();
    }, 2100);

    return () => {
      window.clearInterval(stepTimer);
      window.clearTimeout(resultTimer);
    };
  }, [createResultOnce, request, router]);

  function continueNow() {
    createResultOnce();
  }

  return (
    <div className="flex flex-1 flex-col justify-center">
      <PageHeader eyebrow={mode?.shortTitleRu ?? "Разбор"} title="Твой разбор собирается">
        <p>{mode?.emotionalPromiseRu ?? "Собираем главное мягко и спокойно."}</p>
        <p className="text-sm font-semibold text-[var(--app-accent)]">{theme.loadingTone}</p>
      </PageHeader>

      <Card className="space-y-4">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-3">
            <span className={`h-3 w-3 rounded-full ${index <= activeStep ? "bg-[var(--app-accent)]" : "bg-[var(--app-border)]"}`} />
            <span className={index <= activeStep ? "font-semibold" : "text-[var(--app-muted)]"}>{step}</span>
          </div>
        ))}

        <button
          type="button"
          onClick={continueNow}
          disabled={ready}
          className="theme-button theme-button-secondary mt-4 min-h-12 w-full rounded-[var(--app-button-radius)] border border-[var(--app-border)] bg-[var(--app-surface-soft)] px-5 text-sm font-bold"
        >
          Открыть разбор
        </button>
      </Card>
    </div>
  );
}
