import { WATCH_BOARD } from "@/lib/mocks/watch";

export interface Watch {
  id: string;
  name: string;
  rule: string;
  lastAlert: string;
  active: boolean;
}

export interface WatchAlert {
  id: string;
  watchId: string;
  when: string;
  title: string;
  detail: string;
}

export interface WatchBoard {
  watches: Watch[];
  alerts: WatchAlert[];
}

// Simulado: no hay datos de mercado en vivo.
export async function getWatchBoard(): Promise<WatchBoard> {
  return WATCH_BOARD;
}
