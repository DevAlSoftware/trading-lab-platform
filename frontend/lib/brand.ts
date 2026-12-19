// Nombres de marca y textos compartidos. Cambiarlos solo acá.

export const BRAND = {
  short: "Faro",
  suffix: "Trading Lab",
  full: "Faro Trading Lab",
  character: "Mara, la farera",
  tagline: "Prueba tu estrategia antes de arriesgar un peso.",
} as const;

// Valores de etapa beta (ajustar antes de salir a producción).
export const PLACEHOLDERS = {
  price: "Por definir",
  limit: "5",
  company: "DevAl Software",
  contact: "hola@tradinglab.co",
  gateway: "pasarela local",
} as const;

export const PANEL_NAV = [
  {
    group: "Principal",
    items: [
      { href: "/panel", label: "Mi panel", hint: "Resumen y progreso" },
    ],
  },
  {
    group: "Ruta de aprendizaje",
    items: [
      { href: "/cursos", label: "El Puerto", hint: "Cursos y lecciones" },
      { href: "/laboratorio", label: "El Astillero", hint: "Laboratorio de pruebas" },
      { href: "/disciplina", label: "La Torre", hint: "Diario y psicotrading" },
    ],
  },
  {
    group: "Herramientas",
    items: [
      { href: "/avanzado", label: "La Vigía", hint: "Alertas con tus reglas" },
    ],
  },
] as const;

export const PUBLIC_NAV = [
  { href: "/cursos", label: "Cursos" },
  { href: "/laboratorio", label: "Laboratorio" },
  { href: "/planes", label: "Planes" },
] as const;

const EDUCATIONAL = "Herramienta educativa.";
const NOT_ADVICE = "No es asesoría de inversión";

export const RISK_TEXT = {
  full: `${EDUCATIONAL} Los resultados pasados no garantizan resultados futuros y esto no es asesoría de inversión. Operar en mercados apalancados implica riesgo de pérdida.`,
  results: `Los resultados pasados no garantizan resultados futuros. ${EDUCATIONAL.slice(0, -1)}, no es asesoría de inversión.`,
  panel: `${EDUCATIONAL} ${NOT_ADVICE}.`,
  roles: `${EDUCATIONAL} ${NOT_ADVICE} ni da señales de compra o venta.`,
  courses: `Contenido educativo. ${NOT_ADVICE} ni recomendación de operar.`,
  watch:
    "Los avisos reflejan solo las reglas que escribiste. No son recomendaciones ni asesoría de inversión.",
} as const;
