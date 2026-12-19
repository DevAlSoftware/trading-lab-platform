import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trading Lab",
  description: "Probá tu estrategia con datos antes de arriesgar un peso.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
