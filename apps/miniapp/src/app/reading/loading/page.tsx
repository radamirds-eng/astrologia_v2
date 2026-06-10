import { redirect } from "next/navigation";

export default function LegacyReadingLoadingPage() {
  redirect("/flow/generation");
}
