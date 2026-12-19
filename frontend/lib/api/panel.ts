import { PANEL_SUMMARY } from "@/lib/mocks/panel";

export interface PanelSummary {
  lesson: { title: string; done: number; total: number };
  lastTest: { name: string; context: string; warning: string };
  limits: { trades: number; maxTrades: number; maxDailyLossPct: number };
  quote: string;
}

// Simulado.
export async function getPanelSummary(): Promise<PanelSummary> {
  return PANEL_SUMMARY;
}
