import { Card } from "@/components/ui/Card";
import type { Metrics } from "@/lib/api";
import { formatNumber } from "@/lib/format";

export function SegmentCard({
  title,
  metrics,
  validation = false,
}: {
  title: string;
  metrics: Metrics;
  validation?: boolean;
}) {
  const rows = [
    { label: "Operaciones", value: formatNumber(metrics.trades) },
    { label: "Retorno", value: `${formatNumber(metrics.return_pct)} %` },
    {
      label: "Factor de ganancia",
      value: metrics.profit_factor === null ? "—" : formatNumber(metrics.profit_factor),
    },
    { label: "Caída máxima", value: `${formatNumber(metrics.max_drawdown_pct)} %`, risk: true },
    { label: "Peor racha perdedora", value: formatNumber(metrics.longest_losing_streak) },
  ];
  return (
    <Card accent={validation ? "lampara" : "none"} className="flex-[1_1_240px] p-[22px]">
      <h3 className={`text-[17px] font-bold ${validation ? "text-lampara" : "text-bahia"}`}>
        {title}
      </h3>
      <dl className="flex flex-col gap-3 text-[15px]">
        {rows.map((row) => (
          <div key={row.label} className="flex justify-between gap-3">
            <dt className="text-bruma">{row.label}</dt>
            <dd className={`font-semibold ${row.risk ? "text-coral" : ""}`}>{row.value}</dd>
          </div>
        ))}
      </dl>
    </Card>
  );
}
