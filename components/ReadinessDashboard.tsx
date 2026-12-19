"use client";

import { useCallback, useEffect, useState } from "react";
import {
  Activity,
  LogOut,
  RefreshCw,
  Share2,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import type { ReadinessSummary, UserSession } from "@/lib/types";
import { ReadinessCard } from "./ReadinessCard";
import { ShareCardModal } from "./ShareCardModal";

interface ReadinessDashboardProps {
  user: UserSession | null;
  initialSummary?: ReadinessSummary;
  isDemo?: boolean;
}

export function ReadinessDashboard({
  user,
  initialSummary,
  isDemo = false,
}: ReadinessDashboardProps) {
  const [days, setDays] = useState<7 | 14>(initialSummary?.days ?? 7);
  const [summary, setSummary] = useState<ReadinessSummary | null>(initialSummary ?? null);
  const [loading, setLoading] = useState(!initialSummary && !isDemo);
  const [error, setError] = useState<string | null>(null);
  const [shareOpen, setShareOpen] = useState(false);

  const loadData = useCallback(
    async (selectedDays: 7 | 14) => {
      if (isDemo) {
        return;
      }
      setLoading(true);
      setError(null);
      try {
        const res = await fetch(`/api/readiness?days=${selectedDays}`, {
          cache: "no-store",
        });
        if (res.status === 401) {
          window.location.href = "/?error=session_expired";
          return;
        }
        if (!res.ok) {
          const data = (await res.json().catch(() => ({}))) as { error?: string };
          throw new Error(data.error ?? "No se pudieron cargar tus entrenamientos.");
        }
        const data = (await res.json()) as ReadinessSummary;
        setSummary(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error inesperado al cargar datos.");
      } finally {
        setLoading(false);
      }
    },
    [isDemo]
  );

  useEffect(() => {
    if (!isDemo && !initialSummary) {
      loadData(days);
    }
  }, [isDemo, initialSummary, loadData, days]);

  async function handleDaysChange(nextDays: 7 | 14) {
    setDays(nextDays);
    if (!isDemo) {
      await loadData(nextDays);
    }
  }

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    window.location.href = "/";
  }

  const greenCount = summary?.muscles.filter((m) => m.status === "green").length ?? 0;
  const amberCount = summary?.muscles.filter((m) => m.status === "amber").length ?? 0;
  const redCount = summary?.muscles.filter((m) => m.status === "red").length ?? 0;

  return (
    <div className="space-y-6">
      {!isDemo && user && (
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-800/80 pb-5">
          <div className="flex items-center gap-3">
            {user.profilePic ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={user.profilePic}
                alt={user.username}
                className="h-10 w-10 rounded-full border border-zinc-700 object-cover"
              />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-sm font-bold text-emerald-300">
                {user.username.slice(0, 2).toUpperCase()}
              </div>
            )}
            <div>
              <div className="flex items-center gap-2">
                <Activity className="h-4 w-4 text-emerald-400" />
                <span className="text-base font-bold tracking-tight text-zinc-100">
                  Hevy Readiness
                </span>
              </div>
              <p className="text-xs text-zinc-400">@{user.username}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              disabled={!summary}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-medium text-zinc-100 transition hover:bg-zinc-800 disabled:opacity-50"
            >
              <Share2 className="h-3.5 w-3.5" />
              Compartir / Descargar
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-950 px-3 py-2 text-xs font-medium text-zinc-400 transition hover:border-zinc-700 hover:text-zinc-100"
            >
              <LogOut className="h-3.5 w-3.5" />
              Cerrar sesión
            </button>
          </div>
        </header>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl border border-zinc-800 bg-zinc-900/80 p-1">
          <button
            type="button"
            onClick={() => handleDaysChange(7)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              days === 7
                ? "bg-zinc-800 text-zinc-100 shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Últimos 7 días
          </button>
          <button
            type="button"
            onClick={() => handleDaysChange(14)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition ${
              days === 14
                ? "bg-zinc-800 text-zinc-100 shadow-sm"
                : "text-zinc-400 hover:text-zinc-200"
            }`}
          >
            Últimos 14 días
          </button>
        </div>

        <div className="flex items-center gap-2">
          {isDemo && (
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              disabled={!summary}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800"
            >
              <Share2 className="h-3.5 w-3.5" />
              Ver tarjeta resumen
            </button>
          )}
          {!isDemo && (
            <button
              type="button"
              onClick={() => loadData(days)}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-800 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:bg-zinc-800 disabled:opacity-50"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} />
              Actualizar datos
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="flex items-center gap-3 rounded-2xl border border-rose-500/30 bg-rose-500/10 p-4 text-sm text-rose-200">
          <AlertCircle className="h-5 w-5 shrink-0 text-rose-400" />
          <p>{error}</p>
        </div>
      )}

      {loading ? (
        <div className="space-y-4">
          <div className="h-32 animate-pulse rounded-3xl bg-zinc-900" />
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {Array.from({ length: 10 }).map((_, idx) => (
              <div key={idx} className="h-32 animate-pulse rounded-2xl bg-zinc-900" />
            ))}
          </div>
        </div>
      ) : summary ? (
        <>
          <section className="rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/10 via-zinc-900/90 to-zinc-950 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                  <Sparkles className="h-3 w-3" />
                  ¿Qué toca hoy?
                </div>
                <h2 className="mt-2.5 text-xl font-bold tracking-tight text-zinc-100 sm:text-2xl">
                  {summary.insight.headline}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-zinc-300">
                  {summary.insight.explanation}
                </p>
              </div>

              <div className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/70 px-4 py-3 text-center">
                <div>
                  <p className="font-mono text-lg font-bold text-emerald-400">{greenCount}</p>
                  <p className="text-[11px] text-zinc-400">Listos</p>
                </div>
                <div className="h-7 w-px bg-zinc-800" />
                <div>
                  <p className="font-mono text-lg font-bold text-amber-400">{amberCount}</p>
                  <p className="text-[11px] text-zinc-400">Recup.</p>
                </div>
                <div className="h-7 w-px bg-zinc-800" />
                <div>
                  <p className="font-mono text-lg font-bold text-rose-400">{redCount}</p>
                  <p className="text-[11px] text-zinc-400">Cargados</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-zinc-200">
                Semáforo por grupo muscular
              </h3>
              <span className="text-xs text-zinc-500">
                {summary.workoutCount} sesiones · {summary.totalEffectiveSets} series efectivas
              </span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {summary.muscles.map((muscle) => (
                <ReadinessCard key={muscle.id} muscle={muscle} />
              ))}
            </div>
          </section>

          <ShareCardModal
            open={shareOpen}
            onClose={() => setShareOpen(false)}
            summary={summary}
            user={user}
          />
        </>
      ) : null}
    </div>
  );
}
