import type { EquityPoint } from "@/lib/api";
import { formatDate, formatMoney } from "@/lib/format";

const WIDTH = 800;
const HEIGHT = 240;

export function EquityChart({
  points,
  splitTime,
}: {
  points: EquityPoint[];
  splitTime?: string;
}) {
  if (points.length < 2) return <p className="hint">No hay datos para dibujar la curva.</p>;

  const values = points.map((p) => p.equity);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const first = Date.parse(points[0].time);
  const last = Date.parse(points[points.length - 1].time);
  const x = (time: string) => ((Date.parse(time) - first) / (last - first || 1)) * WIDTH;
  const y = (equity: number) => HEIGHT - ((equity - min) / span) * HEIGHT;
  const line = points.map((p) => `${x(p.time).toFixed(1)},${y(p.equity).toFixed(1)}`).join(" ");

  return (
    <figure>
      <p className="hint">Máximo: {formatMoney(max)}</p>
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        preserveAspectRatio="none"
        role="img"
        aria-label={`Curva de capital: de ${formatMoney(values[0])} a ${formatMoney(
          values[values.length - 1],
        )}; mínimo ${formatMoney(min)}, máximo ${formatMoney(max)}.`}
      >
        <polyline points={line} />
        {splitTime && <line x1={x(splitTime)} x2={x(splitTime)} y1={0} y2={HEIGHT} />}
      </svg>
      <p className="hint">Mínimo: {formatMoney(min)}</p>
      <figcaption className="hint">
        {formatDate(points[0].time)} a {formatDate(points[points.length - 1].time)}
        {splitTime && " · La línea punteada marca la primera operación del tramo de validación."}
      </figcaption>
    </figure>
  );
}
