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
          <h1 className="text-2xl font-semibold text-ink">Logout</h1>
          <StateMessage
            title="Logout placeholder"
            description="Demo auth mode does not clear a real session. Use this page as a shell until backend logout is connected."
            tone="neutral"
          />
          <div className="flex gap-4 text-sm">
            <Link className="font-medium underline" href="/login">
              Back to login
            </Link>
            <Link className="font-medium underline" href="/overview">
              Back to dashboard
            </Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-lg items-center px-4 py-10">
      <div className="w-full space-y-4">
        <h1 className="text-2xl font-semibold text-ink">Logout</h1>
        <StateMessage
          title="Backend logout pending"
          description="Future backend auth will expose POST /v1/creator/logout. No token clearing is implemented in the frontend shell."
          tone="warning"
        />
        <div className="flex gap-4 text-sm">
          <Link className="font-medium underline" href="/login">
            Back to login
          </Link>
          <Link className="font-medium underline" href="/overview">
            Back to dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
