import type { Course } from "@/lib/api/courses";

// El contenido de las lecciones lo debe revisar una persona experta: donde no hay texto, no se
// inventa. Los ids del primer curso se conservan para no perder el avance ya guardado.
const lessons = (prefix: string, titles: string[]) =>
  titles.map((title, index) => ({ id: `${prefix}${index + 1}`, title }));

export const COURSES: Course[] = [
  {
    id: "fundamentos",
    title: "Fundamentos del Trading desde cero",
    level: "Gratis · Nivel Novato",
    lessons: lessons("", [
      "Qué es el trading (y qué no es)",
      "Oro y Nasdaq: cómo se mueven",
      "Spread, comisión y deslizamiento",
      "Qué es un stop loss",
      "Cuánto arriesgar por operación",
      "Qué significa probar una estrategia",
    ]).map((lesson) =>
      lesson.id === "3"
        ? {
            ...lesson,
            takeaway:
              "Por qué una estrategia que se ve rentable puede perder plata al sumarle los costos, y cómo verlos en el Laboratorio.",
          }
        : lesson,
    ),
  },
  {
    id: "indicadores",
    title: "Lectura de Mercado e Indicadores",
    level: "Nivel Básico",
    lessons: lessons("indicadores-", [
      "Cómo leer una vela y un gráfico",
      "Media móvil simple (SMA)",
      "Media móvil exponencial (EMA)",
      "Índice de fuerza relativa (RSI)",
      "Rango verdadero promedio (ATR)",
      "Límites de los indicadores",
    ]),
  },
  {
    id: "backtesting",
    title: "Backtesting y Validación Científica",
    level: "Nivel Intermedio",
    lessons: lessons("backtesting-", [
      "De una idea a reglas que se puedan probar",
      "Costos reales: spread, comisión y deslizamiento",
      "Mirar el futuro sin darse cuenta",
      "Drawdown y peores rachas",
      "Validación fuera de muestra (out-of-sample)",
      "Cómo reconocer el sobreajuste",
    ]),
  },
  {
    id: "riesgo",
    title: "Gestión de Riesgo y Psicotrading",
    level: "Todos los niveles",
    lessons: lessons("riesgo-", [
      "Riesgo por operación",
      "Tamaño de la posición",
      "Límites diarios y pausas",
      "Sesgos que afectan tus decisiones",
      "Sobreoperar y querer recuperar pérdidas",
      "La bitácora: anotar y revisar",
    ]),
  },
];
