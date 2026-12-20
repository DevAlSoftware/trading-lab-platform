import { PANEL_SUMMARY } from "@/lib/mocks/panel";

export interface PanelSummary {
  lastTest: { name: string; context: string; warning: string };
  quote: string;
}

// Simulado.
export async function getPanelSummary(): Promise<PanelSummary> {
  return PANEL_SUMMARY;
}
