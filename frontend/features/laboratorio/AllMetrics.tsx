import { Table } from "@/components/ui/Table";
import type { Metrics } from "@/lib/api";
import { formatMoney, formatNumber } from "@/lib/format";
import { Disclosure } from "./Disclosure";

const METRICS: { label: string; value: (m: Metrics) => string }[] = [
  { label: "Ganancia o pérdida neta", value: (m) => formatMoney(m.net_profit) },
  { label: "Operaciones ganadoras", value: (m) => `${formatNumber(m.win_rate_pct)} %` },
  { label: "Ganancia promedio", value: (m) => formatMoney(m.avg_win) },
  { label: "Pérdida promedio", value: (m) => formatMoney(m.avg_loss) },
  { label: "Esperanza por operación", value: (m) => formatMoney(m.expectancy) },
  { label: "Esperanza en R", value: (m) => formatNumber(m.expectancy_r) },
];

export function AllMetrics({
  sample,
  validation,
}: {
  sample: Metrics;
  validation: Metrics | null;
}) {
  return (
    <Disclosure label="Ver más métricas">
      <Table
        caption="Más métricas"
        rows={METRICS}
        rowKey={(metric) => metric.label}
        columns={[
          { key: "label", header: "Métrica", rowHeader: true, cell: (m) => m.label },
          { key: "sample", header: "Prueba", align: "right", cell: (m) => m.value(sample) },
          ...(validation
            ? [
                {
                  key: "validation",
                  header: "Validación",
                  align: "right" as const,
                  cell: (m: (typeof METRICS)[number]) => m.value(validation),
                },
              ]
            : []),
        ]}
      />
    </Disclosure>
  );
}
