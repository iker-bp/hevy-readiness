import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hevy Readiness — Semáforo Inteligente de Fatiga y Recuperación",
  description:
    "Companion app no oficial para Hevy. Analiza tus entrenamientos recientes y descubre qué grupos musculares están listos para entrenar hoy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="dark">
      <body className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30">
        {children}
      </body>
    </html>
  );
}
