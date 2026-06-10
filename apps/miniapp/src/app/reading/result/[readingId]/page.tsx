"use client";

import { useEffect, useState } from "react";
import type { ReadingResult } from "@/config/types";
import { localReadingRepository } from "@/features/reading/localReadingRepository";
import { ReadingResultView } from "../ReadingResultView";

export default function SavedReadingResultPage({ params }: { params: { readingId: string } }) {
  const [result, setResult] = useState<ReadingResult | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setResult(localReadingRepository.getReadingResult(params.readingId));
    setLoaded(true);
  }, [params.readingId]);

  if (!loaded) {
    return null;
  }

  return <ReadingResultView result={result} onSaved={setResult} />;
}
