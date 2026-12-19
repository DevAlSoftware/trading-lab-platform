// Vigilias y avisos SIMULADOS. Los textos describen reglas cumplidas: nunca dicen qué hacer.
import type { WatchBoard } from "@/lib/api/watch";

export const WATCH_BOARD: WatchBoard = {
  watches: [
    {
      id: "cruce",
      name: "Cruce de medias 20/50",
      rule: "XAUUSD · H1 · Entrada: EMA 20 cruza arriba de EMA 50",
      lastAlert: "hoy, 10:00",
      active: true,
    },
    {
      id: "rsi",
      name: "Rebote en RSI bajo",
      rule: "NAS100 · H4 · Entrada: RSI(14) cruza arriba de 30",
      lastAlert: "hace 3 días",
      active: false,
    },
  ],
  alerts: [
    {
      id: "aviso-1",
      watchId: "cruce",
      when: "Hoy · 10:00 · Práctica",
      title: "Se cumplió tu regla de entrada: Cruce de medias 20/50 en XAUUSD H1.",
      detail:
        "Tu stop sería 2 × ATR y tu riesgo, 1 % de la cuenta. Revisá el contexto y decidí vos.",
    },
  ],
};
