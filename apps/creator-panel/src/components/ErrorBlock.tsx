import type { DataError } from "@/features/result";
import { StateMessage } from "./StateMessage";

type ErrorBlockProps = {
  error: DataError;
};

const errorTitles: Record<DataError["type"], string> = {
  configuration_error: "Backend API не настроен",
  network_error: "Backend API недоступен",
  http_error: "Backend API вернул ошибку",
  parse_error: "Некорректный ответ Backend API",
  unknown_error: "Не удалось загрузить данные"
};

export function ErrorBlock({ error }: ErrorBlockProps) {
  const isConfig = error.type === "configuration_error";
  const title = errorTitles[error.type] ?? "Не удалось загрузить данные";
  const description = isConfig
    ? "Укажите NEXT_PUBLIC_API_BASE_URL для подключения Creator Panel к backend API."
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
