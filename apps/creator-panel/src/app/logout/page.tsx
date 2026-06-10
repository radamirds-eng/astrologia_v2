import Link from "next/link";
import { isDemoAuthMode } from "@/config/env";
import { StateMessage } from "@/components/StateMessage";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function LogoutPage() {
  if (isDemoAuthMode()) {
    return (
      <main className="mx-auto flex min-h-screen max-w-lg items-center px-4 py-10">
        <div className="w-full space-y-4">
          <h1 className="text-2xl font-semibold text-ink">Выход</h1>
          <StateMessage
            title="Заглушка выхода"
            description="В demo auth mode реальная сессия не очищается. Страница будет подключена после backend logout."
            tone="neutral"
          />
          <div className="flex gap-4 text-sm">
            <Link className="font-medium underline" href="/login">
              К входу
            </Link>
            <Link className="font-medium underline" href="/">
              К обзору
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-lg items-center px-4 py-10">
      <div className="w-full space-y-4">
        <h1 className="text-2xl font-semibold text-ink">Выход</h1>
        <StateMessage
          title="Backend logout — позже"
          description="Backend auth предоставит POST /v1/creator/logout. Очистка токена в frontend shell не реализована."
          tone="warning"
        />
        <div className="flex gap-4 text-sm">
          <Link className="font-medium underline" href="/login">
            К входу
          </Link>
          <Link className="font-medium underline" href="/">
            К обзору
          </Link>
        </div>
      </div>
    </main>
  );
}
