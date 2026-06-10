import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppShell } from "@/components/AppShell";
import { DesignProvider } from "@/features/miniapp/designs/DesignProvider";
import { RuntimeProvider } from "@/features/miniapp/runtimeProvider";
import { getBrandName } from "@/features/miniapp/runtime";

export const metadata: Metadata = {
  title: getBrandName(),
  description: "Структурный wireframe мини-приложения астрологических разборов"
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <RuntimeProvider>
          <DesignProvider>
            <AppShell>{children}</AppShell>
          </DesignProvider>
        </RuntimeProvider>
      </body>
    </html>
  );
}
