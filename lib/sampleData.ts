import { calculateReadiness } from "./readiness";
import type { HevyWorkout, ReadinessSummary } from "./types";

function hoursAgo(h: number): string {
  return new Date(Date.now() - h * 60 * 60 * 1000).toISOString();
}

export function getSampleWorkouts(): HevyWorkout[] {
  return [
    {
      id: "demo-1",
      title: "Push Day (Pecho & Tríceps)",
      start_time: hoursAgo(14),
      exercises: [
        { title: "Bench Press (Barbell)", sets: [{ type: "warmup" }, { type: "normal" }, { type: "normal" }, { type: "normal" }, { type: "normal" }] },
        { title: "Incline Bench Press (Dumbbell)", sets: [{ type: "normal" }, { type: "normal" }, { type: "normal" }] },
        { title: "Lateral Raise (Dumbbell)", sets: [{ type: "normal" }, { type: "normal" }, { type: "normal" }] },
        { title: "Triceps Pushdown", sets: [{ type: "normal" }, { type: "normal" }, { type: "normal" }] },
      ],
    },
    {
      id: "demo-2",
      title: "Pull Day (Espalda & Bíceps)",
      start_time: hoursAgo(44),
      exercises: [
        { title: "Pull Up", sets: [{ type: "normal" }, { type: "normal" }, { type: "normal" }, { type: "normal" }] },
        { title: "Seated Cable Row", sets: [{ type: "normal" }, { type: "normal" }, { type: "normal" }] },
        { title: "Hammer Curl (Dumbbell)", sets: [{ type: "normal" }, { type: "normal" }, { type: "normal" }] },
      ],
    },
    {
      id: "demo-3",
      title: "Leg Day (Cuádriceps & Glúteos)",
      start_time: hoursAgo(96),
      exercises: [
        { title: "Squat (Barbell)", sets: [{ type: "warmup" }, { type: "normal" }, { type: "normal" }, { type: "normal" }] },
        { title: "Romanian Deadlift (Barbell)", sets: [{ type: "normal" }, { type: "normal" }, { type: "normal" }] },
        { title: "Standing Calf Raise", sets: [{ type: "normal" }, { type: "normal" }, { type: "normal" }] },
      ],
    },
    {
      id: "demo-4",
      title: "Upper Body",
      start_time: hoursAgo(135),
      exercises: [
        { title: "Overhead Press (Barbell)", sets: [{ type: "normal" }, { type: "normal" }, { type: "normal" }] },
        { title: "Lat Pulldown (Cable)", sets: [{ type: "normal" }, { type: "normal" }, { type: "normal" }] },
        { title: "Chest Fly (Machine)", sets: [{ type: "normal" }, { type: "normal" }] },
      ],
    },
  ];
}

export function getSampleReadiness(days: 7 | 14 = 7): ReadinessSummary {
  return calculateReadiness(getSampleWorkouts(), days, new Date(), true);
}
