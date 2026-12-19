import type { EquityPoint } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/format";

const WIDTH = 640;
const HEIGHT = 200;
const PAD = 8;

export function EquityChart({ points, splitTime }: { points: EquityPoint[]; splitTime?: string }) {
  if (points.length < 2) return <p className="text-sm text-bruma">No hay datos para la curva.</p>;

  const values = points.map((p) => p.equity);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const first = Date.parse(points[0].time);
  const last = Date.parse(points[points.length - 1].time);
  const x = (time: string) => ((Date.parse(time) - first) / (last - first || 1)) * WIDTH;
  const y = (equity: number) =>
    HEIGHT - PAD - ((equity - min) / (max - min || 1)) * (HEIGHT - 2 * PAD);
  const line = (list: EquityPoint[]) =>
    list.map((p) => `${x(p.time).toFixed(1)},${y(p.equity).toFixed(1)}`).join(" ");

  const split = splitTime ? Date.parse(splitTime) : Infinity;
  const cut = points.findIndex((p) => Date.parse(p.time) >= split);
  const sample = cut === -1 ? points : points.slice(0, cut + 1);
  const validation = cut === -1 ? [] : points.slice(cut);

  return (
    <figure className="flex flex-col gap-2">
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        width="100%"
        height={HEIGHT}
        preserveAspectRatio="none"
        fill="none"
        strokeWidth="3"
        strokeLinejoin="round"
        role="img"
        aria-label={`Curva de capital: de ${formatMoney(values[0])} a ${formatMoney(
          values[values.length - 1],
        )}; mínimo ${formatMoney(min)}, máximo ${formatMoney(max)}.`}
      >
        <path
          d={`M0 160 H${WIDTH} M0 110 H${WIDTH} M0 60 H${WIDTH}`}
          className="stroke-linea"
          strokeWidth="1"
        />
        <polyline
          points={line(sample)}
          className="stroke-bahia"
          vectorEffect="non-scaling-stroke"
        />
        {validation.length > 0 && (
          <>
            <polyline
              points={line(validation)}
              className="stroke-lampara"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d={`M${x(validation[0].time)} 0 V${HEIGHT}`}
              className="stroke-lampara"
              strokeWidth="1"
              strokeDasharray="4 4"
            />
          </>
        )}
      </svg>
      <figcaption className="text-[13px] text-bruma">
        {formatDate(points[0].time)} a {formatDate(points[points.length - 1].time)} · entre{" "}
        {formatMoney(min)} y {formatMoney(max)}
        {validation.length > 0 && (
          <>
            {" "}
            · <span className="text-lampara">Validación</span> desde la línea punteada
          </>
        )}
      </figcaption>
    </figure>
  );
}
