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
          <h1 className="text-2xl font-semibold text-ink">Creator Login</h1>
          <StateMessage
            title="Demo creator access"
            description="Auth mode is demo. The panel uses a local demo session with owner permissions. No password or provider is required."
            tone="neutral"
          />
          <Link className="inline-flex rounded-md bg-ink px-4 py-2 text-sm font-medium text-white" href="/overview">
            Continue to dashboard
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-lg items-center px-4 py-10">
      <div className="w-full space-y-4">
        <h1 className="text-2xl font-semibold text-ink">Creator Login</h1>
        <StateMessage
          title="Backend login is not connected yet"
          description="The C# backend will provide the session and auth flow. This page is a placeholder only."
          tone="warning"
        />
        <div className="rounded-lg border border-line bg-panel p-4 text-sm text-slate-700">
          <p className="font-medium text-ink">Required env</p>
          <ul className="mt-2 space-y-1 font-mono text-xs">
            <li>NEXT_PUBLIC_AUTH_MODE=backend</li>
            <li>NEXT_PUBLIC_API_BASE_URL=https://api.example.com</li>
          </ul>
        </div>
        <Link className="inline-flex text-sm font-medium underline" href="/integration">
          View integration status
        </Link>
      </div>
    </main>
  );
}
