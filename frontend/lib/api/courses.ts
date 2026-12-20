import { COURSES } from "@/lib/mocks/courses";
import { PLACEHOLDERS } from "@/lib/brand";

export interface Lesson {
  id: string;
  title: string;
  takeaway?: string;
  exercise?: string;
  /** Dónde se practica lo de la lección. */
  practice?: "laboratorio" | "bitacora";
  /** Sin definir hasta producir los videos. */
  duration?: string;
}

export interface Course {
  id: string;
  title: string;
  level: string;
  lessons: Lesson[];
}

export interface Term {
  term: string;
  definition?: string;
}

export const lessonDuration = (lesson: Lesson) => lesson.duration ?? PLACEHOLDERS.duration;

// Las definiciones se publican cuando las revise una persona experta.
const TERMS = [
  "Apalancamiento",
  "ATR",
  "Deslizamiento",
  "Drawdown",
  "EMA",
  "Margen",
  "Objetivo",
  "RSI",
  "SMA",
  "Sobreajuste",
  "Spread",
  "Stop loss",
  "Temporalidad",
  "Vela",
];

export async function getGlossary(): Promise<Term[]> {
  return TERMS.map((term) => ({ term }));
}

// Simulado.
export async function getCourses(): Promise<Course[]> {
  return COURSES;
}
