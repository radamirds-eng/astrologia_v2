import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Astro Creator Panel",
  description: "Frontend dashboard foundation for astrology Mini App creators"
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
