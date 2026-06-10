import type { DataError } from "@/features/result";
import { StateMessage } from "./StateMessage";

type ErrorBlockProps = {
  error: DataError;
};

const errorTitles: Record<DataError["type"], string> = {
  configuration_error: "Backend API is not configured",
  network_error: "Backend API is unreachable",
  http_error: "Backend API returned an error",
  parse_error: "Backend API response was invalid",
  unknown_error: "Data could not be loaded"
};

export function ErrorBlock({ error }: ErrorBlockProps) {
  const isConfig = error.type === "configuration_error";
  const title = errorTitles[error.type] ?? "Data could not be loaded";
  const description = isConfig
    ? "Set NEXT_PUBLIC_API_BASE_URL to connect the Creator Panel to the backend API."
    : error.message;
  const detail = [`type: ${error.type}`, error.status !== undefined ? `status: ${error.status}` : null]
    .filter(Boolean)
    .join(" · ");

  return (
    <StateMessage title={title} description={description} tone={isConfig ? "warning" : "danger"}>
      <p className="font-mono text-xs opacity-80">{detail}</p>
    </StateMessage>
  );
}
