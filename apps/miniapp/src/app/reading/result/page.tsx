"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import type { ReadingResult } from "@/config/types";
import { localReadingRepository } from "@/features/reading/localReadingRepository";
import { ReadingResultView } from "./ReadingResultView";

export default function ReadingResultPage() {
  const router = useRouter();
  const [result, setResult] = useState<ReadingResult | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const currentResult = localReadingRepository.getCurrentResult() ?? localReadingRepository.listSavedReadings()[0] ?? null;
    setResult(currentResult);
    setLoaded(true);
  }, []);

  if (!loaded) {
    return null;
  }

  if (!result) {
    return <ReadingResultView result={null} onSaved={setResult} />;
  }

  return <ReadingResultView result={result} onSaved={setResult} onMissing={() => router.replace("/reading")} />;
}
