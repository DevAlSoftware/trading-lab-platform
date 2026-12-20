import { CALENDAR } from "@/lib/mocks/calendar";

export interface CalendarEvent {
  /** Días desde hoy. */
  dayOffset: number;
  time: string;
  title: string;
  impact: "alto" | "medio";
  markets: string[];
}

// Simulado: aquí se conecta el proveedor cuando se elija uno.
export async function getCalendar(): Promise<CalendarEvent[]> {
  return CALENDAR;
}
