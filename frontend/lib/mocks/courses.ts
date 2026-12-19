import type { Course } from "@/lib/api/courses";

// Títulos tomados del diseño. El contenido de las lecciones lo debe revisar una persona experta:
// donde no hay texto, no se inventa.
export const COURSE: Course = {
  title: "Fundamentos del trading",
  totalLessons: 12,
  lessons: [
    { id: "1", title: "Qué es el trading (y qué no es)" },
    { id: "2", title: "Oro y Nasdaq: cómo se mueven" },
    {
      id: "3",
      title: "Spread, comisión y deslizamiento",
      takeaway:
        "Por qué una estrategia que se ve rentable puede perder plata al sumarle los costos, y cómo verlos en el Laboratorio.",
    },
    { id: "4", title: "Qué es un stop loss" },
    { id: "5", title: "Cuánto arriesgar por operación" },
    { id: "6", title: "Qué significa probar una estrategia" },
  ],
  upcoming: [
    "Gestión del riesgo",
    "Psicotrading",
    "Cómo leer un gráfico",
    "Estrategias simples explicadas",
  ],
};
