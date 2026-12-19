"use client";

import { useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Download, X, Activity } from "lucide-react";
import type { ReadinessStatus, ReadinessSummary, UserSession } from "@/lib/types";

const DOT_COLOR: Record<ReadinessStatus, string> = {
  green: "bg-emerald-400",
  amber: "bg-amber-400",
  red: "bg-rose-500",
};

const TEXT_COLOR: Record<ReadinessStatus, string> = {
  green: "text-emerald-300",
  amber: "text-amber-300",
  red: "text-rose-300",
};

interface ShareCardModalProps {
  open: boolean;
  onClose: () => void;
  summary: ReadinessSummary;
  user: UserSession | null;
}

export function ShareCardModal({ open, onClose, summary, user }: ShareCardModalProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [downloading, setDownloading] = useState(false);
  const [imgError, setImgError] = useState(false);

  if (!open) return null;

  async function handleDownload() {
    if (!cardRef.current) return;
    setDownloading(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: "#09090b",
      });
      const link = document.createElement("a");
      link.download = `hevy-readiness-${summary.days}d.png`;
      link.href = dataUrl;
      link.click();
    } catch {
      // Fallback silently if canvas export fails
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-3xl border border-zinc-800 bg-zinc-950 p-5 shadow-2xl">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-base font-semibold text-zinc-100">Tarjeta resumen</h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100"
            aria-label="Cerrar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div
          ref={cardRef}
          className="rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 via-zinc-950 to-zinc-900 p-5"
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {user?.profilePic && !imgError ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={user.profilePic}
                  alt={user.username}
                  className="h-10 w-10 rounded-full border border-zinc-700 object-cover"
                  crossOrigin="anonymous"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="flex h-10 w-10 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-sm font-bold text-emerald-300">
                  {(user?.username ?? "HR").charAt(0).toUpperCase()}
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-zinc-100">
                  {user ? `@${user.username}` : "Vista de ejemplo"}
                </p>
                <p className="text-xs text-zinc-400">Últimos {summary.days} días</p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-900 px-2.5 py-1 text-[11px] font-medium text-zinc-300">
              <Activity className="h-3.5 w-3.5 text-emerald-400" />
              Readiness
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3">
            <p className="text-[11px] font-medium uppercase tracking-wider text-emerald-400">
              ¿Qué toca hoy?
            </p>
            <p className="mt-1 text-sm font-semibold text-zinc-100">{summary.insight.headline}</p>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2">
            {summary.muscles.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between rounded-lg border border-zinc-800/80 bg-zinc-900/60 px-2.5 py-1.5"
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2 w-2 rounded-full ${DOT_COLOR[m.status]}`} />
                  <span className="text-xs font-medium text-zinc-200">{m.label}</span>
                </div>
                <span className={`font-mono text-xs font-semibold ${TEXT_COLOR[m.status]}`}>
                  {m.score}%
                </span>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-center justify-between border-t border-zinc-800/80 pt-3 text-[11px] text-zinc-500">
            <span>Hevy Readiness · Companion no oficial</span>
            <span>{summary.workoutCount} sesiones</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleDownload}
          disabled={downloading}
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-400 disabled:opacity-60"
        >
          <Download className="h-4 w-4" />
          {downloading ? "Generando imagen..." : "Descargar imagen PNG"}
        </button>
      </div>
    </div>
  );
}
