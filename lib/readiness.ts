import { MUSCLE_GROUPS, mapExerciseToMuscles } from "./muscleMap";
import type {
  HevyWorkout,
  MuscleGroupId,
  MuscleReadiness,
  ReadinessInsight,
  ReadinessStatus,
  ReadinessSummary,
} from "./types";

function formatRelativeTime(hours: number | null): string {
  if (hours === null) {
    return "Sin entrenar";
  }
  if (hours < 2) return "Hace menos de 2h";
  if (hours < 24) return `Hace ${Math.round(hours)}h`;
  const days = Math.floor(hours / 24);
  if (days === 1) return "Ayer";
  return `Hace ${days} días`;
}

function getEffectiveSetCount(sets: HevyWorkout["exercises"][number]["sets"]): number {
  return sets.filter((s) => {
    const t = (s.type ?? "normal").toLowerCase();
    return t !== "warmup" && t !== "warm_up";
  }).length;
}

export function calculateReadiness(
  workouts: HevyWorkout[],
  days: 7 | 14,
  now: Date = new Date(),
  isDemo = false
): ReadinessSummary {
  const cutoffMs = now.getTime() - days * 24 * 60 * 60 * 1000;

  const stats: Record<
    MuscleGroupId,
    { effectiveSets: number; lastTrainedMs: number | null }
  > = {
    chest: { effectiveSets: 0, lastTrainedMs: null },
    back: { effectiveSets: 0, lastTrainedMs: null },
    shoulders: { effectiveSets: 0, lastTrainedMs: null },
    biceps: { effectiveSets: 0, lastTrainedMs: null },
    triceps: { effectiveSets: 0, lastTrainedMs: null },
    quads: { effectiveSets: 0, lastTrainedMs: null },
    hamstrings: { effectiveSets: 0, lastTrainedMs: null },
    glutes: { effectiveSets: 0, lastTrainedMs: null },
    calves: { effectiveSets: 0, lastTrainedMs: null },
    core: { effectiveSets: 0, lastTrainedMs: null },
  };

  const recentWorkouts = workouts.filter((w) => {
    const start = Date.parse(w.start_time);
    return !Number.isNaN(start) && start >= cutoffMs && start <= now.getTime() + 60 * 60 * 1000;
  });

  let totalEffectiveSets = 0;

  for (const workout of recentWorkouts) {
    const startMs = Date.parse(workout.start_time);
    for (const exercise of workout.exercises ?? []) {
      const effectiveSets = getEffectiveSetCount(exercise.sets ?? []);
      if (effectiveSets <= 0) continue;
      totalEffectiveSets += effectiveSets;

      const mapping = mapExerciseToMuscles(exercise.title);
      if (!mapping) continue;

      for (const muscleId of mapping.primary) {
        stats[muscleId].effectiveSets += effectiveSets;
        if (stats[muscleId].lastTrainedMs === null || startMs > stats[muscleId].lastTrainedMs) {
          stats[muscleId].lastTrainedMs = startMs;
        }
      }

      for (const muscleId of mapping.secondary ?? []) {
        stats[muscleId].effectiveSets += Math.round(effectiveSets * 0.5);
        if (stats[muscleId].lastTrainedMs === null || startMs > stats[muscleId].lastTrainedMs) {
          stats[muscleId].lastTrainedMs = startMs;
        }
      }
    }
  }

  const highVolumeThreshold = days === 7 ? 16 : 28;
  const modVolumeThreshold = days === 7 ? 8 : 14;

  const muscles: MuscleReadiness[] = MUSCLE_GROUPS.map((meta) => {
    const entry = stats[meta.id];
    const hours =
      entry.lastTrainedMs === null
        ? null
        : Math.max(0, (now.getTime() - entry.lastTrainedMs) / (1000 * 60 * 60));

    let status: ReadinessStatus = "green";
    let score = 96;
    let reason = "";

    if (hours === null) {
      status = "green";
      score = 100;
      reason = `Sin carga registrada en los últimos ${days} días.`;
    } else if (hours < 24 || entry.effectiveSets >= highVolumeThreshold) {
      status = "red";
      const timePenalty = hours < 24 ? 55 : 20;
      const volPenalty = Math.min(35, Math.round((entry.effectiveSets / highVolumeThreshold) * 30));
      score = Math.max(10, Math.min(39, 100 - timePenalty - volPenalty));
      reason =
        hours < 24
          ? `Entrenado hace ${Math.round(hours)}h (${entry.effectiveSets} series). Necesita descanso.`
          : `Volumen alto acumulado (${entry.effectiveSets} series en ${days}d). Conviene descargar.`;
    } else if (hours < 72 || entry.effectiveSets >= modVolumeThreshold) {
      status = "amber";
      const timeFactor = Math.min(1, Math.max(0, (hours - 24) / 48));
      const base = 45 + Math.round(timeFactor * 30);
      const volAdj = entry.effectiveSets >= modVolumeThreshold ? -8 : 0;
      score = Math.max(40, Math.min(78, base + volAdj));
      reason =
        hours < 72
          ? `En recuperación (${Math.round(hours)}h desde la última sesión, ${entry.effectiveSets} series).`
          : `Volumen moderado acumulado (${entry.effectiveSets} series en ${days}d).`;
    } else {
      status = "green";
      const extraBonus = Math.min(18, Math.round(((hours - 72) / 48) * 18));
      score = Math.max(80, Math.min(100, 82 + extraBonus - Math.min(8, Math.floor(entry.effectiveSets / 2))));
      reason = `Más de 72h de descanso y solo ${entry.effectiveSets} series acumuladas.`;
    }

    return {
      id: meta.id,
      label: meta.label,
      labelEn: meta.labelEn,
      status,
      score,
      effectiveSets: entry.effectiveSets,
      lastTrainedAt: entry.lastTrainedMs ? new Date(entry.lastTrainedMs).toISOString() : null,
      hoursSinceLastTrained: hours !== null ? Math.round(hours) : null,
      lastTrainedLabel: formatRelativeTime(hours),
      reason,
    };
  });

  const sortedByFreshness = [...muscles].sort((a, b) => b.score - a.score || a.effectiveSets - b.effectiveSets);
  const greenMuscles = sortedByFreshness.filter((m) => m.status === "green");
  const recommended = (greenMuscles.length >= 2 ? greenMuscles : sortedByFreshness).slice(0, 3);
  const restNeeded = muscles.filter((m) => m.status === "red").sort((a, b) => a.score - b.score);

  let headline = "";
  let explanation = "";

  if (recentWorkouts.length === 0) {
    headline = "Todo listo para entrenar hoy";
    explanation = `No encontramos entrenamientos en los últimos ${days} días, así que todos tus grupos musculares están en verde (100% frescos).`;
  } else if (recommended.length > 0) {
    const names = recommended.map((m) => m.label).join(", ");
    headline = `Hoy te toca: ${names}`;
    const first = recommended[0];
    const hoursText =
      first.hoursSinceLastTrained === null
        ? `sin entrenar en ${days} días`
        : `${first.hoursSinceLastTrained}h de descanso`;
    const restText =
      restNeeded.length > 0
        ? ` Evita ${restNeeded.map((m) => m.label).join(", ")} porque siguen cargados.`
        : " No tienes ningún grupo muscular en rojo.";
    explanation = `${first.label} lidera tu frescura (${hoursText}, ${first.effectiveSets} series efectivas).${restText}`;
  } else {
    headline = "Día de recuperación activa";
    explanation = "Varios grupos musculares acumulan fatiga reciente. Una sesión ligera o movilidad hoy te sentará genial.";
  }

  const insight: ReadinessInsight = {
    recommended,
    restNeeded,
    headline,
    explanation,
  };

  return {
    days,
    generatedAt: now.toISOString(),
    workoutCount: recentWorkouts.length,
    totalEffectiveSets,
    muscles,
    insight,
    isDemo,
  };
}
