import { StatusBadge } from "@/components/StatusBadge";
import type { ProductValidationHint, ProductValidationStatus } from "../productValidation";

type ProductValidationHintsProps = {
  hints: ProductValidationHint[];
};

function statusLabel(status: ProductValidationStatus) {
  if (status === "done") return "Готово";
  if (status === "recommended") return "Рекомендуется заполнить";
  if (status === "price_check") return "Проверьте цену";
  return "Скрыт";
}

function statusTone(status: ProductValidationStatus): "good" | "warning" | "muted" {
  if (status === "done") return "good";
  if (status === "price_check" || status === "recommended") return "warning";
  return "muted";
}

export function ProductValidationHints({ hints }: ProductValidationHintsProps) {
  if (hints.length === 0) {
    return null;
  }

  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {hints.map((hint) => (
        <li key={hint.id}>
          <StatusBadge label={`${hint.label} · ${statusLabel(hint.status)}`} tone={statusTone(hint.status)} />
        </li>
      ))}
    </ul>
  );
}
