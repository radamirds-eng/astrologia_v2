import { redirect } from "next/navigation";

export default function LegacySavedReadingResultPage({ params }: { params: { readingId: string } }) {
  redirect(`/reports/result/${params.readingId}`);
}
