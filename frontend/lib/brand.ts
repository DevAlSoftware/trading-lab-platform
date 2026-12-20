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

/** Las cinco entradas fijas de la app; el detalle es la zona de la historia. */
export const APP_NAV = [
  { href: "/hoy", label: "Hoy", hint: "La isla" },
  { href: "/aprender", label: "Aprender", hint: "El Puerto" },
  { href: "/laboratorio", label: "Laboratorio", hint: "El Astillero" },
  { href: "/vigilancia", label: "Vigilancia", hint: "La Vigía" },
  { href: "/bitacora", label: "Bitácora", hint: "La Torre" },
] as const;

/** Fuera del menú principal, en el menú de usuario. */
export const ACCOUNT_NAV = [
  { href: "/cuenta/perfil", label: "Perfil" },
  { href: "/cuenta/plan", label: "Mi plan" },
  { href: "/planes", label: "Planes" },
] as const;

export const PUBLIC_NAV = [
  { href: "/aprender", label: "Cursos" },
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
