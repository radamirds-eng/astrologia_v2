import Link from "next/link";
import { isDemoAuthMode } from "@/config/env";
import { StateMessage } from "@/components/StateMessage";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default function LoginPage() {
  if (isDemoAuthMode()) {
    return (
      <main className="mx-auto flex min-h-screen max-w-lg items-center px-4 py-10">
        <div className="w-full space-y-4">
          <h1 className="text-2xl font-semibold text-ink">Вход креатора</h1>
          <StateMessage
            title="Демо-доступ креатора"
            description="Режим auth — demo. Панель использует локальную демо-сессию с правами владельца. Пароль и провайдер не требуются."
            tone="neutral"
          />
          <Link className="inline-flex rounded-md bg-ink px-4 py-2 text-sm font-medium text-white" href="/">
            Перейти к обзору
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-lg items-center px-4 py-10">
      <div className="w-full space-y-4">
        <h1 className="text-2xl font-semibold text-ink">Вход креатора</h1>
        <StateMessage
          title="Backend login не подключён"
          description="Backend предоставит сессию и auth flow. Эта страница — заглушка."
          tone="warning"
        />
        <div className="rounded-lg border border-line bg-panel p-4 text-sm text-slate-700">
          <p className="font-medium text-ink">Необходимые переменные</p>
          <ul className="mt-2 space-y-1 font-mono text-xs">
            <li>NEXT_PUBLIC_AUTH_MODE=backend</li>
            <li>NEXT_PUBLIC_API_BASE_URL=https://api.example.com</li>
          </ul>
        </div>
        <Link className="inline-flex text-sm font-medium underline" href="/integration">
          Статус интеграции
        </Link>
      </div>
    </main>
  );
}
