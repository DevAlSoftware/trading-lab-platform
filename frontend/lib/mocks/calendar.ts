// Calendario INVENTADO para diseñar la pantalla: no son eventos ni fechas reales.
import type { CalendarEvent } from "@/lib/api/calendar";

const event = (
  dayOffset: number,
  time: string,
  title: string,
  impact: CalendarEvent["impact"],
  markets: string[],
): CalendarEvent => ({ dayOffset, time, title, impact, markets });

const BOTH = ["XAUUSD", "NAS100"];

export const CALENDAR: CalendarEvent[] = [
  event(0, "07:30", "Dato de inflación (ejemplo)", "alto", BOTH),
  event(0, "09:00", "Encuesta de confianza (ejemplo)", "medio", ["NAS100"]),
  event(1, "13:00", "Decisión de tasas de interés (ejemplo)", "alto", BOTH),
  event(2, "07:30", "Informe de empleo (ejemplo)", "alto", BOTH),
  event(4, "10:00", "Discurso de banco central (ejemplo)", "medio", ["XAUUSD"]),
];
