export type MuscleGroupId =
  | "chest"
  | "back"
  | "shoulders"
  | "biceps"
  | "triceps"
  | "quads"
  | "hamstrings"
  | "glutes"
  | "calves"
  | "core";

export type ReadinessStatus = "green" | "amber" | "red";

export interface MuscleMeta {
  id: MuscleGroupId;
  label: string;
  labelEn: string;
  shortLabel: string;
}

export interface HevySet {
  index?: number;
  type?: string; // "normal", "warmup", "dropset", "failure", etc.
  weight_kg?: number | null;
  reps?: number | null;
  distance_meters?: number | null;
  duration_seconds?: number | null;
  rpe?: number | null;
}

export interface HevyExercise {
  index?: number;
  title: string;
  notes?: string | null;
  exercise_template_id?: string;
  superset_id?: number | null;
  sets: HevySet[];
}

export interface HevyWorkout {
  id: string;
  title: string;
  description?: string | null;
  start_time: string;
  end_time?: string;
  exercises: HevyExercise[];
}

export interface MuscleReadiness {
  id: MuscleGroupId;
  label: string;
  labelEn: string;
  status: ReadinessStatus;
  score: number; // 0-100
  effectiveSets: number;
  lastTrainedAt: string | null;
  hoursSinceLastTrained: number | null;
  lastTrainedLabel: string;
  reason: string;
}

export interface ReadinessInsight {
  recommended: MuscleReadiness[];
  restNeeded: MuscleReadiness[];
  headline: string;
  explanation: string;
}

export interface ReadinessSummary {
  days: 7 | 14;
  generatedAt: string;
  workoutCount: number;
  totalEffectiveSets: number;
  muscles: MuscleReadiness[];
  insight: ReadinessInsight;
  isDemo?: boolean;
}

export interface UserSession {
  userId: string;
  username: string;
  profilePic: string | null;
}
