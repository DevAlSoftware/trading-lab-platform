export interface IslandNode {
  label: string;
  lit: boolean;
}

// Posición de las cuatro luces, en orden: Puerto, Astillero, Vigilancia, Bitácora.
const SPOTS = [
  { x: 150, y: 300 },
  { x: 330, y: 262 },
  { x: 520, y: 300 },
  { x: 690, y: 262 },
];

// Estrellas: x, y, radio, opacidad.
const STARS = [
  [60, 50, 1.6, 0.8],
  [140, 110, 1.2, 0.6],
  [230, 40, 1.8, 0.9],
  [330, 90, 1.2, 0.5],
  [420, 30, 1.4, 0.7],
  [520, 70, 1.8, 0.8],
  [610, 36, 1.2, 0.6],
  [700, 96, 1.6, 0.7],
  [760, 40, 1.2, 0.5],
  [90, 170, 1.2, 0.5],
  [480, 150, 1.2, 0.4],
];

function describe(nodes: IslandNode[]) {
  const base = "Ilustración de una isla con un faro encendido de noche";
  if (nodes.length === 0) return base;
  const lit = nodes.filter((node) => node.lit).map((node) => node.label);
  const detail = lit.length ? `: ${lit.join(", ")}` : "";
  return `${base}. ${lit.length} de ${nodes.length} luces encendidas${detail}`;
}

/** La isla del diseño. Con `nodes` muestra las luces de progreso; sin ellos, solo el paisaje. */
export function IslandScene({
  nodes = [],
  className,
}: {
  nodes?: IslandNode[];
  className?: string;
}) {
  return (
    <div className={`overflow-hidden ${className ?? ""}`}>
      <svg
        viewBox="0 0 800 420"
        width="100%"
        height="100%"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={describe(nodes)}
        className="block"
      >
        <rect width="800" height="420" className="fill-cielo" />
        <rect width="800" height="150" className="fill-cielo-alto" />
        {STARS.map(([x, y, r, opacity]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r={r} opacity={opacity} className="fill-espuma" />
        ))}
        <circle cx="640" cy="110" r="46" opacity=".92" className="fill-espuma" />
        <circle cx="660" cy="100" r="40" className="fill-cielo-alto" />
        <polygon points="400,175 800,60 800,215" opacity=".16" className="fill-lampara" />
        <polygon points="400,175 0,70 0,215" opacity=".10" className="fill-lampara" />
        <rect y="262" width="800" height="158" className="fill-marea" />
        <rect y="318" width="800" height="102" className="fill-mar-hondo" />
        <g fill="none" strokeWidth="2">
          <path
            d="M0 290 Q60 280 120 290 T240 290 T360 290 T480 290 T600 290 T720 290 T840 290"
            className="stroke-linea"
          />
          <path
            d="M0 346 Q70 336 140 346 T280 346 T420 346 T560 346 T700 346 T840 346"
            className="stroke-linea"
          />
          <path
            d="M0 392 Q80 382 160 392 T320 392 T480 392 T640 392 T800 392"
            className="stroke-roca"
          />
        </g>
        <path d="M250 300 Q330 238 400 238 Q480 238 560 300 Z" className="fill-roca" />
        <path d="M290 300 Q350 252 400 252 Q450 252 510 300 Z" className="fill-pradera" />
        <path d="M380 252 L388 120 H412 L420 252 Z" className="fill-espuma" />
        <path d="M383 200 L417 200 L415 178 L385 178 Z" className="fill-coral" />
        <path d="M385 150 L415 150 L413 130 L387 130 Z" className="fill-coral" />
        <rect
          x="382"
          y="104"
          width="36"
          height="18"
          rx="3"
          strokeWidth="2"
          className="fill-noche stroke-espuma"
        />
        <circle cx="400" cy="113" r="9" className="fill-lampara" />
        <circle cx="400" cy="113" r="26" opacity=".22" className="fill-lampara" />
        <path d="M376 104 L400 84 L424 104 Z" className="fill-espuma" />
        <path d="M600 318 L660 318 L650 330 L610 330 Z" className="fill-madera" />
        <path d="M630 316 V282 L656 316 Z" opacity=".9" className="fill-espuma" />
        {/* Encendida: punto con halo. Apagada: anillo. No depende solo del color. */}
        {nodes.slice(0, SPOTS.length).map((node, index) => {
          const { x, y } = SPOTS[index];
          return (
            <g key={node.label} data-lit={node.lit}>
              {node.lit && <circle cx={x} cy={y} r="26" opacity=".18" className="fill-lampara" />}
              <circle
                cx={x}
                cy={y}
                r="11"
                strokeWidth="2"
                className={node.lit ? "fill-lampara" : "fill-noche stroke-apagada"}
              />
              <text
                x={x}
                y={y + 34}
                textAnchor="middle"
                fontSize="14"
                fontWeight="600"
                className={node.lit ? "fill-espuma" : "fill-bruma"}
              >
                {node.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
