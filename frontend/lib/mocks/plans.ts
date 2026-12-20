import { PLACEHOLDERS } from "@/lib/brand";
import type { PlanCatalog } from "@/lib/api/plans";

const { price, limit } = PLACEHOLDERS;

export const PLAN_CATALOG: PlanCatalog = {
  plans: [
    {
      id: "marinero",
      name: "Marinero",
      summary: "Para conocer la isla.",
      price: "Gratis",
      monthly: false,
      includes: `Primeras lecciones del Puerto · ${limit} pruebas al día en el Astillero · Datos de ejemplo`,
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
        "Todos los cursos y plantillas de Excel · Más pruebas al día · Oro y Nasdaq · Explicaciones con IA (con tope) · La Torre: diario y límites",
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
  ],
  features: [
    {
      name: "Cursos del Puerto",
      values: { marinero: "Primeras lecciones", navegante: "Todos", capitan: "Todos" },
    },
    { name: "Pruebas al día", values: { marinero: limit, navegante: limit, capitan: limit } },
    {
      name: "Mercados",
      values: {
        marinero: "Oro (ejemplo)",
        navegante: "Oro y Nasdaq",
        capitan: "Oro, Nasdaq y los que se sumen",
      },
    },
    {
      name: "Explicaciones con IA",
      values: { marinero: "No", navegante: "Con tope", capitan: "Tope mayor" },
    },
    { name: "Plantillas de Excel", values: { marinero: "No", navegante: "Sí", capitan: "Sí" } },
    {
      name: "La Torre: diario y límites",
      values: { marinero: "Básico", navegante: "Completo", capitan: "Completo" },
    },
    {
      name: "La Vigía: vigilias y avisos",
      values: { marinero: "No", navegante: "No", capitan: "Sí" },
    },
  ],
};
