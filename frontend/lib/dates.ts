/** Fecha local AAAA-MM-DD: los contadores cambian a la medianoche de la persona. */
export const localDate = (date = new Date()) => date.toLocaleDateString("sv-SE");

/** `offset` días desde una fecha local (negativo hacia atrás). */
export function shiftDay(day: string, offset: number) {
  const [year, month, date] = day.split("-").map(Number);
  return localDate(new Date(year, month - 1, date + offset, 12));
}

export const previousDay = (day: string) => shiftDay(day, -1);
