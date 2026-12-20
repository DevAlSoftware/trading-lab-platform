// Nombres de marca y textos compartidos. Cambiarlos solo acá.

export const BRAND = {
  short: "Faro",
  suffix: "Trading Lab",
  full: "Faro Trading Lab",
  character: "Mara, la farera",
  tagline: "Prueba tu estrategia antes de arriesgar un peso.",
} as const;

// Marcadores hasta definir los valores reales: precios y límites no se inventan.
export const PLACEHOLDERS = {
  price: "[PRECIO]",
  limit: "[LÍMITE]",
  company: "DevAl Software",
  contact: "hola@tradinglab.co",
  gateway: "pasarela local",
} as const;

/** Las cinco entradas fijas de la app; el detalle es la zona de la historia. */
export const APP_NAV = [
  { href: "/hoy", label: "Hoy", hint: "La isla" },
  { href: "/aprender", label: "Aprender", hint: "El Puerto" },
  { href: "/laboratorio", label: "Laboratorio", hint: "El Astillero" },
  { href: "/vigilancia", label: "Vigilancia", hint: "La Vigía", feature: "watch" },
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

/** Pantallas dentro de cada sección del menú. */
export const SUB_NAV = {
  aprender: [
    { href: "/aprender", label: "Rutas" },
    { href: "/aprender/glosario", label: "Glosario" },
    { href: "/aprender/plantillas", label: "Plantillas de Excel", feature: "excelTemplates" },
    { href: "/que-es-el-trading", label: "¿Qué es el trading?" },
  ],
  laboratorio: [
    { href: "/laboratorio", label: "Resumen" },
    { href: "/laboratorio/nueva", label: "Nueva prueba" },
    { href: "/laboratorio/estrategias", label: "Mis estrategias" },
    { href: "/laboratorio/plantillas", label: "Estrategias de ejemplo" },
    { href: "/mercados", label: "Mercados" },
  ],
  vigilancia: [
    { href: "/vigilancia", label: "Mis vigilias" },
    { href: "/vigilancia/nueva", label: "Nueva vigilia", feature: "watch" },
    { href: "/mercado/calendario", label: "Calendario" },
    { href: "/mercados", label: "Mercados" },
  ],
  bitacora: [
    { href: "/bitacora", label: "Hoy" },
    { href: "/bitacora/diario", label: "Diario", feature: "journal" },
    { href: "/bitacora/revision", label: "Revisión semanal", feature: "journal" },
  ],
} as const;

/** Rutas de aprendizaje; sus lecciones llegan con los datos de cursos. */
export const LEARNING_PATHS = [
  { id: "1", title: "Antes de arriesgar un peso", level: "Principiante" },
  { id: "2", title: "Probar con método", level: "Intermedio" },
  { id: "3", title: "Mente y disciplina", level: "Psicotrading" },
  { id: "4", title: "Tus reglas vigilando", level: "Avanzado" },
] as const;
