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

// Borradores: los valida una persona experta. Los términos sin texto no se inventan.
const TERMS: Term[] = [
  {
    term: "Apalancamiento",
    definition:
      "Mover una posición más grande que el dinero que pones. Multiplica ganancias y pérdidas.",
  },
  { term: "ATR" },
  { term: "Deslizamiento" },
  {
    term: "Drawdown",
    definition: "Caída desde el punto más alto de la cuenta hasta el más bajo que le sigue.",
  },
  { term: "EMA" },
  { term: "Margen", definition: "Dinero que el bróker aparta como respaldo de una posición." },
  { term: "Objetivo" },
  { term: "RSI" },
  { term: "SMA" },
  {
    term: "Sobreajuste",
    definition: "Reglas tan ajustadas al pasado que fallan con datos nuevos.",
  },
  {
    term: "Spread",
    definition: "Diferencia entre el precio de compra y el de venta. Es un costo.",
  },
  {
    term: "Stop loss",
    definition:
      "Precio fijado de antemano para cerrar y limitar la pérdida. No siempre se ejecuta exacto.",
  },
  { term: "Temporalidad" },
  { term: "Vela", definition: "Resumen de apertura, máximo, mínimo y cierre de un periodo." },
];

export async function getGlossary(): Promise<Term[]> {
  return TERMS;
}

// Simulado.
export async function getCourses(): Promise<Course[]> {
  return COURSES;
}
