import type { Metadata, Viewport } from "next";
import "./globals.css";
import { AppShell } from "@/components/AppShell";
import { DesignProvider } from "@/features/miniapp/designs/DesignProvider";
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
        <DesignProvider>
          <AppShell>{children}</AppShell>
        </DesignProvider>
      </body>
    </html>
  );
}
