import { Activity, ArrowRight, AlertCircle, ShieldCheck } from "lucide-react";
import { getSession } from "@/lib/hevy";
import { getSampleReadiness } from "@/lib/sampleData";
import { ReadinessDashboard } from "@/components/ReadinessDashboard";

const ERROR_MESSAGES: Record<string, string> = {
  access_denied: "Cancelaste la autorización con Hevy. Puedes volver a intentarlo cuando quieras.",
  invalid_state: "La validación de seguridad OAuth expiró o no coincide. Intenta conectar de nuevo.",
  config_missing: "Faltan variables de entorno (HEVY_CLIENT_ID / HEVY_CLIENT_SECRET / HEVY_REDIRECT_URI).",
  token_exchange_failed: "No se pudo completar el inicio de sesión con Hevy. Inténtalo de nuevo.",
  session_expired: "Tu sesión ha expirado. Vuelve a conectar tu cuenta de Hevy.",
};

export default async function HomePage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const session = await getSession();
  const params = await searchParams;
  const errorMessage = params.error
    ? ERROR_MESSAGES[params.error] ?? "Ocurrió un error al conectar con Hevy."
    : null;

  if (session) {
    return (
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <ReadinessDashboard user={session} />
        <footer className="mt-12 border-t border-zinc-900 pt-6 text-center text-xs text-zinc-500">
          Hevy Readiness es una companion app no oficial y de solo lectura. No está afiliada,
          patrocinada ni asociada oficialmente con Hevy.
        </footer>
      </main>
    );
  }

  const demoSummary = getSampleReadiness(7);

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <nav className="mb-10 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10">
            <Activity className="h-5 w-5 text-emerald-400" />
          </div>
          <span className="text-lg font-bold tracking-tight text-zinc-100">
            Hevy Readiness
          </span>
        </div>
        <a
          href="/api/auth/login"
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-emerald-400"
        >
          Conectar con Hevy
          <ArrowRight className="h-3.5 w-3.5" />
        </a>
      </nav>

      {errorMessage && (
        <div className="mb-8 flex items-center gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" />
          <p>{errorMessage}</p>
        </div>
      )}

      <section className="mb-10 max-w-3xl">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs font-medium text-zinc-300">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
          100% solo lectura · Sin base de datos · Companion no oficial
        </div>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-zinc-100 sm:text-5xl">
          Semáforo inteligente de fatiga y recuperación
        </h1>
        <p className="mt-4 text-base leading-relaxed text-zinc-400 sm:text-lg">
          Conecta tu cuenta de Hevy mediante OAuth y descubre en segundos qué grupos
          musculares están frescos para entrenar hoy, cuáles están en recuperación y cuáles
          necesitan descanso.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href="/api/auth/login"
            className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition hover:bg-emerald-400"
          >
            Conectar con Hevy
            <ArrowRight className="h-4 w-4" />
          </a>
          <span className="text-xs text-zinc-500">
            Tus tokens se guardan en cookies seguras HttpOnly.
          </span>
        </div>
      </section>

      <section className="rounded-3xl border border-zinc-800/80 bg-zinc-900/30 p-4 sm:p-6">
        <div className="mb-4 flex items-center justify-between border-b border-zinc-800/80 pb-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
            Vista previa con datos de ejemplo
          </span>
          <span className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-medium text-emerald-300">
            Demo interactiva
          </span>
        </div>
        <ReadinessDashboard user={null} initialSummary={demoSummary} isDemo />
      </section>

      <footer className="mt-12 border-t border-zinc-900 pt-6 text-center text-xs text-zinc-500">
        Hevy Readiness es una companion app no oficial para Hevy. No está afiliada,
        patrocinada ni respaldada oficialmente por Hevy.{" "}
        <a
          href="/privacy"
          className="text-zinc-400 underline decoration-zinc-700 underline-offset-2 transition hover:text-zinc-200"
        >
          Privacy Policy
        </a>
      </footer>
    </main>
  );
}
