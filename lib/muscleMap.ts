import type { MuscleGroupId, MuscleMeta } from "./types";

export const MUSCLE_GROUPS: MuscleMeta[] = [
  { id: "chest", label: "Pecho", labelEn: "Chest", shortLabel: "Pecho" },
  { id: "back", label: "Espalda", labelEn: "Back", shortLabel: "Espalda" },
  { id: "shoulders", label: "Hombros", labelEn: "Shoulders", shortLabel: "Hombros" },
  { id: "biceps", label: "Bíceps", labelEn: "Biceps", shortLabel: "Bíceps" },
  { id: "triceps", label: "Tríceps", labelEn: "Triceps", shortLabel: "Tríceps" },
  { id: "quads", label: "Cuádriceps", labelEn: "Quads", shortLabel: "Cuádriceps" },
  { id: "hamstrings", label: "Isquios", labelEn: "Hamstrings", shortLabel: "Isquios" },
  { id: "glutes", label: "Glúteos", labelEn: "Glutes", shortLabel: "Glúteos" },
  { id: "calves", label: "Gemelos", labelEn: "Calves", shortLabel: "Gemelos" },
  { id: "core", label: "Core", labelEn: "Core", shortLabel: "Core" },
];

export interface MuscleMapping {
  primary: MuscleGroupId[];
  secondary?: MuscleGroupId[];
}

const EXACT_MAP: Record<string, MuscleMapping> = {
  // Chest / Pecho
  "bench press (barbell)": { primary: ["chest"], secondary: ["triceps", "shoulders"] },
  "bench press (dumbbell)": { primary: ["chest"], secondary: ["triceps", "shoulders"] },
  "incline bench press (barbell)": { primary: ["chest"], secondary: ["shoulders", "triceps"] },
  "incline bench press (dumbbell)": { primary: ["chest"], secondary: ["shoulders", "triceps"] },
  "decline bench press (barbell)": { primary: ["chest"], secondary: ["triceps"] },
  "chest fly (dumbbell)": { primary: ["chest"] },
  "chest fly (machine)": { primary: ["chest"] },
  "cable fly": { primary: ["chest"] },
  "push up": { primary: ["chest"], secondary: ["triceps", "shoulders", "core"] },
  "dips": { primary: ["chest", "triceps"], secondary: ["shoulders"] },
  "press de banca": { primary: ["chest"], secondary: ["triceps", "shoulders"] },
  "press inclinado": { primary: ["chest"], secondary: ["shoulders", "triceps"] },
  "aperturas con mancuernas": { primary: ["chest"] },
  "cruces en polea": { primary: ["chest"] },
  "flexiones": { primary: ["chest"], secondary: ["triceps", "shoulders", "core"] },
  "fondos": { primary: ["chest", "triceps"], secondary: ["shoulders"] },

  // Back / Espalda
  "pull up": { primary: ["back"], secondary: ["biceps"] },
  "chin up": { primary: ["back", "biceps"] },
  "lat pulldown (cable)": { primary: ["back"], secondary: ["biceps"] },
  "lat pulldown (machine)": { primary: ["back"], secondary: ["biceps"] },
  "bent over row (barbell)": { primary: ["back"], secondary: ["biceps", "hamstrings"] },
  "bent over row (dumbbell)": { primary: ["back"], secondary: ["biceps"] },
  "seated cable row": { primary: ["back"], secondary: ["biceps"] },
  "t bar row": { primary: ["back"], secondary: ["biceps"] },
  "deadlift (barbell)": { primary: ["back", "hamstrings", "glutes"], secondary: ["core", "quads"] },
  "face pull": { primary: ["shoulders", "back"] },
  "dominadas": { primary: ["back"], secondary: ["biceps"] },
  "jalon al pecho": { primary: ["back"], secondary: ["biceps"] },
  "remo con barra": { primary: ["back"], secondary: ["biceps"] },
  "remo en polea": { primary: ["back"], secondary: ["biceps"] },
  "remo con mancuerna": { primary: ["back"], secondary: ["biceps"] },
  "peso muerto": { primary: ["back", "hamstrings", "glutes"], secondary: ["core"] },

  // Shoulders / Hombros
  "overhead press (barbell)": { primary: ["shoulders"], secondary: ["triceps", "core"] },
  "overhead press (dumbbell)": { primary: ["shoulders"], secondary: ["triceps"] },
  "lateral raise (dumbbell)": { primary: ["shoulders"] },
  "lateral raise (cable)": { primary: ["shoulders"] },
  "front raise (dumbbell)": { primary: ["shoulders"] },
  "rear delt fly": { primary: ["shoulders", "back"] },
  "arnold press": { primary: ["shoulders"], secondary: ["triceps"] },
  "press militar": { primary: ["shoulders"], secondary: ["triceps", "core"] },
  "elevaciones laterales": { primary: ["shoulders"] },
  "pajaros": { primary: ["shoulders", "back"] },

  // Biceps
  "bicep curl (barbell)": { primary: ["biceps"] },
  "bicep curl (dumbbell)": { primary: ["biceps"] },
  "hammer curl (dumbbell)": { primary: ["biceps"] },
  "preacher curl": { primary: ["biceps"] },
  "incline dumbbell curl": { primary: ["biceps"] },
  "curl de biceps": { primary: ["biceps"] },
  "curl martillo": { primary: ["biceps"] },
  "curl predicador": { primary: ["biceps"] },

  // Triceps
  "triceps pushdown": { primary: ["triceps"] },
  "triceps extension": { primary: ["triceps"] },
  "skullcrusher (barbell)": { primary: ["triceps"] },
  "overhead triceps extension": { primary: ["triceps"] },
  "close grip bench press": { primary: ["triceps", "chest"] },
  "extension de triceps": { primary: ["triceps"] },
  "press frances": { primary: ["triceps"] },
  "jalon de triceps": { primary: ["triceps"] },

  // Quads / Cuádriceps
  "squat (barbell)": { primary: ["quads", "glutes"], secondary: ["hamstrings", "core"] },
  "front squat": { primary: ["quads"], secondary: ["glutes", "core"] },
  "leg press": { primary: ["quads", "glutes"] },
  "leg extension": { primary: ["quads"] },
  "bulgarian split squat": { primary: ["quads", "glutes"], secondary: ["hamstrings"] },
  "lunge": { primary: ["quads", "glutes"] },
  "hack squat": { primary: ["quads"], secondary: ["glutes"] },
  "sentadilla": { primary: ["quads", "glutes"], secondary: ["core"] },
  "prensa de piernas": { primary: ["quads", "glutes"] },
  "extension de cuadriceps": { primary: ["quads"] },
  "zancadas": { primary: ["quads", "glutes"] },
  "sentadilla bulgara": { primary: ["quads", "glutes"] },

  // Hamstrings / Isquios
  "romanian deadlift (barbell)": { primary: ["hamstrings", "glutes"], secondary: ["back"] },
  "romanian deadlift (dumbbell)": { primary: ["hamstrings", "glutes"] },
  "lying leg curl": { primary: ["hamstrings"] },
  "seated leg curl": { primary: ["hamstrings"] },
  "good morning": { primary: ["hamstrings", "back", "glutes"] },
  "peso muerto rumano": { primary: ["hamstrings", "glutes"], secondary: ["back"] },
  "curl femoral": { primary: ["hamstrings"] },

  // Glutes / Glúteos
  "hip thrust (barbell)": { primary: ["glutes"], secondary: ["hamstrings"] },
  "glute bridge": { primary: ["glutes"] },
  "hip abduction": { primary: ["glutes"] },
  "cable kickback": { primary: ["glutes"] },
  "empuje de cadera": { primary: ["glutes"], secondary: ["hamstrings"] },
  "puente de gluteos": { primary: ["glutes"] },

  // Calves / Gemelos
  "standing calf raise": { primary: ["calves"] },
  "seated calf raise": { primary: ["calves"] },
  "calf press": { primary: ["calves"] },
  "elevacion de gemelos": { primary: ["calves"] },
  "gemelos": { primary: ["calves"] },

  // Core
  "plank": { primary: ["core"] },
  "crunch": { primary: ["core"] },
  "hanging leg raise": { primary: ["core"] },
  "russian twist": { primary: ["core"] },
  "ab wheel": { primary: ["core"] },
  "cable crunch": { primary: ["core"] },
  "plancha": { primary: ["core"] },
  "abdominales": { primary: ["core"] },
  "elevacion de piernas": { primary: ["core"] },
};

const KEYWORD_RULES: Array<{ keywords: string[]; mapping: MuscleMapping }> = [
  { keywords: ["bench", "chest", "pec", "fly", "push up", "push-up", "pecho", "banca", "apertura", "flexion", "crossover"], mapping: { primary: ["chest"], secondary: ["triceps", "shoulders"] } },
  { keywords: ["pull up", "pull-up", "chin up", "lat", "row", "pulldown", "espalda", "dominada", "jalon", "remo", "shrug", "trap"], mapping: { primary: ["back"], secondary: ["biceps"] } },
  { keywords: ["romanian", "rdl", "leg curl", "hamstring", "femoral", "isquio", "stiff leg"], mapping: { primary: ["hamstrings"], secondary: ["glutes"] } },
  { keywords: ["deadlift", "peso muerto"], mapping: { primary: ["back", "hamstrings", "glutes"], secondary: ["core"] } },
  { keywords: ["hip thrust", "glute", "gluteo", "abduct", "kickback", "cadera"], mapping: { primary: ["glutes"], secondary: ["hamstrings"] } },
  { keywords: ["squat", "leg press", "leg ext", "lunge", "quad", "sentadilla", "prensa", "cuadricep", "zancada", "hack", "split"], mapping: { primary: ["quads"], secondary: ["glutes"] } },
  { keywords: ["calf", "calves", "gemelo", "soleus", "pantorrilla"], mapping: { primary: ["calves"] } },
  { keywords: ["shoulder", "delt", "overhead", "ohp", "military", "lateral raise", "front raise", "arnold", "hombro", "militar", "lateral", "face pull", "pajaro"], mapping: { primary: ["shoulders"], secondary: ["triceps"] } },
  { keywords: ["bicep", "curl", "hammer", "preacher", "martillo", "predicador"], mapping: { primary: ["biceps"] } },
  { keywords: ["tricep", "pushdown", "skull", "extension", "dip", "fondo", "frances"], mapping: { primary: ["triceps"] } },
  { keywords: ["ab", "core", "plank", "crunch", "leg raise", "twist", "plancha", "abdomen", "rueda"], mapping: { primary: ["core"] } },
];

function normalize(input: string): string {
  return input
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim();
}

export function mapExerciseToMuscles(title: string): MuscleMapping | null {
  const norm = normalize(title);
  if (!norm) return null;

  if (EXACT_MAP[norm]) {
    return EXACT_MAP[norm];
  }

  // Partial exact key match
  for (const [key, mapping] of Object.entries(EXACT_MAP)) {
    if (norm.includes(key) || key.includes(norm)) {
      return mapping;
    }
  }

  // Keyword fallback
  for (const rule of KEYWORD_RULES) {
    if (rule.keywords.some((kw) => norm.includes(kw))) {
      return rule.mapping;
    }
  }

  return null;
}
