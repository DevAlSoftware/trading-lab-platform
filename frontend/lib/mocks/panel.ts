import type { PanelSummary } from "@/lib/api/panel";

export const PANEL_SUMMARY: PanelSummary = {
  lesson: {
    title: "Lección 3: Qué es el spread y por qué te cuesta plata",
    done: 3,
    total: 12,
  },
  lastTest: {
    name: "Cruce de medias 20/50",
    context: "XAUUSD · H1 · datos sintéticos",
    warning: "Aviso: ganó en la muestra pero no en la validación.",
  },
  limits: { trades: 2, maxTrades: 3, maxDailyLossPct: 1 },
  quote:
    "Una estrategia que solo funciona con los datos con que la armaste no es una estrategia: es un recuerdo.",
};
