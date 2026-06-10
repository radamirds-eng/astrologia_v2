import Link from "next/link";
import type { CreatorPermission } from "@/config/types";
import { StateMessage } from "./StateMessage";

type AccessStateProps =
  | {
      type: "login";
    }
  | {
      type: "no-access";
      permission: CreatorPermission;
    }
  | {
      type: "backend-auth";
    };

export function AccessState(props: AccessStateProps) {
  if (props.type === "login") {
    return (
      <StateMessage
        title="Требуется вход"
        description="Для доступа к этому разделу нужна сессия креатора. Используйте страницу входа до подключения backend auth."
        tone="warning"
      >
        <Link className="text-sm font-medium underline" href="/login">
          Перейти ко входу
        </Link>
      </StateMessage>
    );
  }

  if (props.type === "backend-auth") {
    return (
      <StateMessage
        title="Backend auth не подключён"
        description="Укажите NEXT_PUBLIC_AUTH_MODE=backend и NEXT_PUBLIC_API_BASE_URL для подключения сессии backend."
        tone="warning"
      >
        <Link className="text-sm font-medium underline" href="/integration">
          Статус интеграции
        </Link>
      </StateMessage>
    );
  }

  return (
    <StateMessage
      title="Нет доступа"
      description={`У вашей роли нет права ${props.permission}.`}
      tone="warning"
    >
      <Link className="text-sm font-medium underline" href="/">
        Вернуться к обзору
      </Link>
    </StateMessage>
  );
}
