import type { Course, Lesson } from "@/lib/api/courses";

// Contenido propuesto: lo valida una persona experta. Donde no hay texto, no se inventa.
// Las lecciones que ya existían conservan su id para no perder el avance guardado.
type Draft = Omit<Lesson, "id" | "title">;
const lesson = (id: string, title: string, extra: Draft = {}): Lesson => ({ id, title, ...extra });
const LAB: Draft = { practice: "laboratorio" };
const LOG: Draft = { practice: "bitacora" };

export const COURSES: Course[] = [
  {
    id: "1",
    title: "Antes de arriesgar un peso",
    level: "Principiante",
    lessons: [
      lesson("1", "Qué es el trading (y qué no es)"),
      lesson("p1-2", "Quién mueve el precio: mercado, brókeres, oferta y demanda"),
      lesson("2", "Oro y Nasdaq: cómo se mueven"),
      lesson("indicadores-1", "Leer un gráfico: velas y temporalidades"),
      lesson("3", "Spread, comisión y deslizamiento", {
        ...LAB,
        takeaway:
          "Por qué una estrategia que se ve rentable puede perder plata al sumarle los costos, y cómo verlos en el Laboratorio.",
      }),
      lesson("p1-6", "Apalancamiento y margen: por qué amplifica las pérdidas"),
      lesson("4", "Stop loss y objetivo", LAB),
      lesson("5", "Cuánto arriesgar por operación", LAB),
      lesson("p1-9", "Punto de control: tu primera prueba", {
        ...LAB,
        exercise: "Arma una estrategia en el Laboratorio y haz tu primera prueba.",
      }),
    ],
  },
  {
    id: "2",
    title: "Probar con método",
    level: "Intermedio",
    lessons: [
      lesson("backtesting-1", "Reglas y condiciones", LAB),
      lesson("p2-2", "Indicadores: medias, RSI y ATR", LAB),
      lesson("6", "Cómo se prueba una estrategia", LAB),
      lesson("backtesting-2", "Costos reales", LAB),
      lesson("backtesting-6", "Sobreajuste y validación", LAB),
      lesson("p2-6", "Cómo leer los resultados", LAB),
    ],
  },
  {
    id: "3",
    title: "Mente y disciplina",
    level: "Psicotrading",
    lessons: [
      lesson("riesgo-4", "Sesgos y emociones: miedo, euforia y FOMO", LOG),
      lesson("riesgo-5", "Sobreoperar", LOG),
      lesson("p3-3", "Tu plan de trading", LOG),
      lesson("riesgo-3", "Límites diarios", LOG),
      lesson("riesgo-6", "Diario y revisión semanal", LOG),
    ],
  },
  {
    id: "4",
    title: "Tus reglas vigilando",
    level: "Avanzado",
    lessons: [
      lesson("p4-1", "Convertir una estrategia en vigilia", LAB),
      lesson("p4-2", "Interpretar avisos sin seguirlos a ciegas"),
      lesson("p4-3", "Calendario y noticias"),
      lesson("p4-4", "Riesgo de portafolio básico"),
    ],
  },
];
