import { Tag } from "@/components/ui/Tag";

const STATS = [
  { label: "Operaciones", value: "131" },
  { label: "Factor de ganancia", value: "1,35" },
  { label: "Caída máxima", value: "10,1 %", risk: true },
];

/** Resultado de muestra (fijo) para la portada; no sale de la API. */
export function EquityPreview() {
  return (
    <div className="flex flex-col gap-4 rounded-[20px] border border-linea bg-marea p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-title font-bold">Cruce de medias 20/50 · XAUUSD · H1</span>
        <Tag tone="coral">Datos sintéticos de ejemplo</Tag>
      </div>
      <svg
        viewBox="0 0 480 190"
        width="100%"
        height="190"
        role="img"
        aria-label="Curva de capital de ejemplo"
      >
        <path d="M0 150 H480 M0 100 H480 M0 50 H480" className="stroke-linea" strokeWidth="1" />
        <polyline
          points="0,150 40,142 80,148 120,128 160,134 200,110 240,118 280,92 320,98 360,70 400,78 440,52 480,44"
          fill="none"
          className="stroke-bahia"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <polyline
          points="0,150 40,150 80,152 120,144 160,148 200,140 240,146 280,138 320,142 360,134 400,138 440,126 480,128"
          fill="none"
          className="stroke-lampara"
          strokeWidth="2"
          strokeDasharray="5 5"
        />
      </svg>
      <dl className="flex flex-wrap gap-3">
        {STATS.map((stat) => (
          <div key={stat.label} className="flex-[1_1_90px] rounded-notice bg-noche px-3.5 py-3">
            <dt className="text-xs text-bruma">{stat.label}</dt>
            <dd className={`font-title text-[22px] font-bold ${stat.risk ? "text-coral" : ""}`}>
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className="text-[13px] text-bruma">
        Línea verde: tu estrategia. Línea amarilla: comprar y mantener. Los resultados pasados no
        garantizan resultados futuros.
      </p>
    </div>
  );
}
