// Matriz única de planes. Las pantallas preguntan con `can` y `limit`, nunca por el nombre.
// Precios y límites sin definir: no se inventan.
import { PLACEHOLDERS } from "@/lib/brand";

export type PlanId = "marinero" | "navegante" | "capitan";

/** `preview`: se puede mirar una parte. */
export type Access = "no" | "preview" | "yes";

const { price, limit: LIMIT } = PLACEHOLDERS;

export interface Plan {
  id: PlanId;
  name: string;
  summary: string;
  price: string;
  monthly: boolean;
  includes: string;
  cta: { label: string; href: string };
  badge?: string;
  recommended?: boolean;
}

export const PLANS: Plan[] = [
  {
    id: "marinero",
    name: "Marinero",
    summary: "Para conocer la isla.",
    price: "Gratis",
    monthly: false,
    includes: `Primeras lecciones del Puerto · ${LIMIT} pruebas al día en el Astillero · Oro con datos de ejemplo · Bitácora básica`,
    cta: { label: "Empezar gratis", href: "/empezar" },
  },
  {
    id: "navegante",
    name: "Navegante",
    badge: "Para aprender de verdad",
    summary: "Para armar y probar tu estrategia.",
    price,
    monthly: true,
    includes:
      "Todas las rutas y plantillas de Excel · Oro y Nasdaq · Explicaciones con IA (con tope) · Bitácora completa · Vista previa de La Vigía",
    cta: { label: "Elegir Navegante", href: "/hoy" },
    recommended: true,
  },
  {
    id: "capitan",
    name: "Capitán",
    summary: "Para quien ya opera.",
    price,
    monthly: true,
    includes:
      "Todo lo de Navegante · La Vigía: vigilias y avisos con tus reglas · Más mercados a medida que se sumen · Mayor tope de IA",
    cta: { label: "Elegir Capitán", href: "/vigilancia" },
  },
];

type ByPlan<T> = Record<PlanId, T>;

const access = (marinero: Access, navegante: Access, capitan: Access): ByPlan<Access> => ({
  marinero,
  navegante,
  capitan,
});
const text = (marinero: string, navegante: string, capitan: string): ByPlan<string> => ({
  marinero,
  navegante,
  capitan,
});

/** Filas en el orden de la tabla comparativa. */
export const FEATURES = {
  beginnerPath: {
    name: "Ruta Principiante",
    access: access("preview", "yes", "yes"),
    values: text("Primeras lecciones", "Completa", "Completa"),
  },
  advancedPaths: {
    name: "Rutas Intermedio, Mente y disciplina y Avanzado",
    access: access("preview", "yes", "yes"),
    values: text("Vista previa", "Sí", "Sí"),
  },
  excelTemplates: {
    name: "Plantillas de Excel",
    access: access("no", "yes", "yes"),
    values: text("No", "Sí", "Sí"),
  },
  nasdaq: {
    name: "Mercados",
    access: access("no", "yes", "yes"),
    values: text("Oro (ejemplo)", "Oro y Nasdaq", "Oro, Nasdaq y los nuevos"),
  },
  ai: {
    name: "Explicaciones con IA",
    access: access("no", "yes", "yes"),
    values: text("No", "Con tope", "Tope mayor"),
  },
  journal: {
    name: "Bitácora",
    access: access("preview", "yes", "yes"),
    values: text("Básica (check-in y límites)", "Completa", "Completa"),
  },
  calendar: {
    name: "Calendario y noticias",
    access: access("preview", "yes", "yes"),
    values: text("Básico", "Completo", "Completo"),
  },
  watch: {
    name: "Vigilancia (modo práctica)",
    access: access("no", "preview", "yes"),
    values: text("No", "Vista previa", "Sí"),
  },
  watchLive: {
    name: "Vigilancia en vivo (futuro)",
    access: access("no", "no", "no"),
    values: text("No", "No", "Próximamente"),
  },
} satisfies Record<string, { name: string; access: ByPlan<Access>; values: ByPlan<string> }>;

export const LIMITS = {
  testsPerDay: { name: "Laboratorio: pruebas al día", values: text(LIMIT, LIMIT, LIMIT) },
  savedStrategies: { name: "Estrategias guardadas", values: text(LIMIT, LIMIT, LIMIT) },
};

export type Feature = keyof typeof FEATURES;
export type Limit = keyof typeof LIMITS;

export const findPlan = (id: PlanId) => PLANS.find((plan) => plan.id === id)!;

export const can = (plan: PlanId, feature: Feature): Access => FEATURES[feature].access[plan];

export const limit = (plan: PlanId, name: Limit) => LIMITS[name].values[plan];

/** El primer plan que da la función completa, si alguno la da. */
export const unlockingPlan = (feature: Feature) =>
  PLANS.find((plan) => can(plan.id, feature) === "yes");

/** Las filas de la tabla comparativa. */
export const comparisonRows = () => [...Object.values(FEATURES), ...Object.values(LIMITS)];
