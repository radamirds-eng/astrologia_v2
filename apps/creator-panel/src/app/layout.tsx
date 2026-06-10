import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Панель креатора Astro",
  description: "Frontend-панель для настройки Mini App и пилотного управления"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
