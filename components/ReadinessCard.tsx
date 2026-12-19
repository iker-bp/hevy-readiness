"use client";

import type { MuscleReadiness, ReadinessStatus } from "@/lib/types";

const STATUS_CONFIG: Record<
  ReadinessStatus,
  {
    label: string;
    dot: string;
    badge: string;
    bar: string;
    border: string;
  }
> = {
  green: {
    label: "Listo",
    dot: "bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.75)]",
    badge: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    bar: "bg-emerald-500",
    border: "border-zinc-800 hover:border-emerald-500/40",
  },
  amber: {
    label: "En recuperación",
    dot: "bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.7)]",
    badge: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    bar: "bg-amber-400",
    border: "border-zinc-800 hover:border-amber-500/40",
  },
  red: {
    label: "Descansar",
    dot: "bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.7)]",
    badge: "bg-rose-500/15 text-rose-300 border-rose-500/30",
    bar: "bg-rose-500",
    border: "border-zinc-800 hover:border-rose-500/40",
  },
};

export function ReadinessCard({ muscle }: { muscle: MuscleReadiness }) {
  const cfg = STATUS_CONFIG[muscle.status];

  return (
    <div
      className={`rounded-2xl border bg-zinc-900/70 p-4 transition-colors ${cfg.border}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${cfg.dot}`} />
          <h3 className="text-sm font-semibold text-zinc-100">{muscle.label}</h3>
        </div>
        <span
          className={`shrink-0 rounded-full border px-2 py-0.5 text-[11px] font-medium ${cfg.badge}`}
        >
          {cfg.label}
        </span>
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-baseline justify-between text-xs">
          <span className="text-zinc-400">Recuperación</span>
          <span className="font-mono font-semibold text-zinc-100">{muscle.score}%</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className={`h-full rounded-full transition-all duration-500 ${cfg.bar}`}
            style={{ width: `${muscle.score}%` }}
          />
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between gap-2 border-t border-zinc-800/80 pt-3 text-xs text-zinc-400">
        <span className="whitespace-nowrap">
          <strong className="font-semibold text-zinc-200">{muscle.effectiveSets}</strong>{" "}
          {muscle.effectiveSets === 1 ? "serie" : "series"}
        </span>
        <span className="truncate">{muscle.lastTrainedLabel}</span>
      </div>
    </div>
  );
}
