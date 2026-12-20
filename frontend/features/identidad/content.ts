// Textos de la guía de identidad (Main.dc.html), en tuteo.
// La columna "No decimos" cita a propósito frases que no se deben usar.

export const INTRO = {
  eyebrow: "Identidad v2 · propuesta",
  title: "Un faro no te dice a dónde ir. Te muestra dónde están las rocas.",
  text: "Faro es un lugar tranquilo para aprender a probar estrategias y a cuidar tu disciplina. Cálido, claro y honesto con el riesgo. Nunca urgente, nunca eufórico.",
};

export const PALETTE = [
  { name: "Noche", hex: "#0B1B2B", use: "Fondo", swatch: "bg-noche" },
  { name: "Marea", hex: "#12283D", use: "Tarjetas", swatch: "bg-marea" },
  { name: "Lámpara", hex: "#F5B544", use: "Acción, luz, logro", swatch: "bg-lampara" },
  { name: "Bahía", hex: "#3CC1B8", use: "Progreso, disciplina", swatch: "bg-bahia" },
  { name: "Coral", hex: "#F0735A", use: "Riesgo y avisos", swatch: "bg-coral" },
  { name: "Espuma", hex: "#F4F1EA", use: "Texto", swatch: "bg-espuma" },
];

export const GAMIFICATION = {
  yes: [
    "Rachas de días que seguiste tu plan, con escudo de descanso.",
    "Luces por completar lecciones y probar con historia larga.",
    "Escribir la hipótesis antes de correr una prueba.",
    "Insignias por método y por respetar tus límites.",
  ],
  never: [
    "Puntos por cantidad de operaciones.",
    "Rankings de mayor rentabilidad.",
    "Confeti o efectos de casino al ganar un trade.",
    "Notificaciones que empujen a operar por volatilidad.",
  ],
};

export const VOICE = {
  say: [
    "“Se cumplió tu regla de entrada.”",
    "“Mira dónde falla tu estrategia.”",
    "“Mis reglas de vigilancia.”",
  ],
  dontSay: [
    "“Compra oro ahora.” “Señal de entrada.”",
    "“Gana hasta…” “Garantizado.”",
    "“Tu mentor te recomienda…”",
  ],
};
