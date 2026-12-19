// Nombres de marca (propuestos) y textos compartidos. Cambiarlos solo acá.

export const BRAND = {
  short: "Faro",
  suffix: "Trading Lab",
  full: "Faro Trading Lab",
  character: "Mara, la farera",
  tagline: "Probá tu estrategia antes de arriesgar un peso.",
} as const;

// Sin definir todavía: se muestran así, entre corchetes.
export const PLACEHOLDERS = {
  price: "[PRECIO]",
  limit: "[LÍMITE]",
  company: "[RAZÓN SOCIAL]",
  contact: "[CONTACTO]",
  gateway: "[PASARELA]",
} as const;

export const PANEL_NAV = [
  { href: "/panel", label: "Mi panel" },
  { href: "/cursos", label: "El Puerto · Cursos" },
  { href: "/laboratorio", label: "El Astillero · Laboratorio" },
  { href: "/avanzado", label: "La Vigía · Avanzado" },
  { href: "/panel", label: "La Torre · Disciplina" },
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
    "Los avisos reflejan solo las reglas que escribiste vos. No son recomendaciones ni asesoría de inversión.",
} as const;
