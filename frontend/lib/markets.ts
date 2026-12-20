// Mercados de la v1. El selector de mercados leerá esta lista: sumar uno es agregar una línea.
export const MARKETS = [
  { symbol: "XAUUSD", name: "Oro" },
  { symbol: "NAS100", name: "Nasdaq" },
] as const;

export type MarketSymbol = (typeof MARKETS)[number]["symbol"];
