import { RiskNotice } from "@/components/ui/RiskNotice";
import type { BacktestReport, Metrics } from "@/lib/api";
import { formatDate, formatMoney, formatNumber } from "@/lib/format";
import { EquityChart } from "./EquityChart";

const METRICS: { label: string; value: (m: Metrics) => string }[] = [
  { label: "Operaciones", value: (m) => formatNumber(m.trades) },
  { label: "Ganancia o pérdida neta", value: (m) => formatMoney(m.net_profit) },
  { label: "Rendimiento", value: (m) => `${formatNumber(m.return_pct)} %` },
  { label: "Operaciones ganadoras", value: (m) => `${formatNumber(m.win_rate_pct)} %` },
  {
    label: "Factor de ganancia",
    value: (m) => (m.profit_factor === null ? "—" : formatNumber(m.profit_factor)),
  },
  { label: "Ganancia promedio", value: (m) => formatMoney(m.avg_win) },
  { label: "Pérdida promedio", value: (m) => formatMoney(m.avg_loss) },
  { label: "Esperanza por operación", value: (m) => formatMoney(m.expectancy) },
  { label: "Esperanza en R", value: (m) => formatNumber(m.expectancy_r) },
  { label: "Caída máxima", value: (m) => `${formatNumber(m.max_drawdown_pct)} %` },
  { label: "Peor racha de pérdidas", value: (m) => formatNumber(m.longest_losing_streak) },
];

const EXIT_REASONS: Record<string, string> = {
  stop_loss: "Stop",
  take_profit: "Objetivo",
  rule_exit: "Regla de salida",
  end_of_data: "Fin de los datos",
};

const TRADE_HEADERS = [
  "Entrada (UTC)",
  "Salida (UTC)",
  "Lado",
  "Tramo",
  "Precio entrada",
  "Precio salida",
  "Lotes",
  "Resultado",
  "R",
  "Motivo",
];

export function Results({ report }: { report: BacktestReport }) {
  const { in_sample, out_of_sample, trades } = report;
  const splitTime = trades.find((t) => t.segment === "out_of_sample")?.entry_time;
  const totalTrades = in_sample.trades + (out_of_sample?.trades ?? 0);

  return (
    <>
      <RiskNotice text={report.disclaimer} />
      {report.warnings.length > 0 && (
        <ul className="warnings">
          {report.warnings.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
      )}
      <p className="hint">
        {report.symbol} {report.timeframe} · fuente: {report.data_source} ·{" "}
        {formatNumber(report.bars)} velas del {formatDate(report.start)} al {formatDate(report.end)}{" "}
        (UTC). Comprar y mantener: {formatNumber(report.buy_and_hold_return_pct)} %.
      </p>

      <h3>Métricas</h3>
      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th scope="col">Métrica</th>
              <th scope="col">Prueba</th>
              {out_of_sample && <th scope="col">Validación</th>}
            </tr>
          </thead>
          <tbody>
            {METRICS.map((metric) => (
              <tr key={metric.label}>
                <th scope="row">{metric.label}</th>
                <td>{metric.value(in_sample)}</td>
                {out_of_sample && <td>{metric.value(out_of_sample)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3>Curva de capital</h3>
      <EquityChart points={report.equity_curve} splitTime={splitTime} />

      <h3>Operaciones</h3>
      {trades.length === 0 ? (
        <p className="hint">La estrategia no abrió ninguna operación.</p>
      ) : (
        <>
          {trades.length < totalTrades && (
            <p className="hint">
              Se muestran las primeras {formatNumber(trades.length)} de {formatNumber(totalTrades)}.
            </p>
          )}
          <div className="scroll tall" tabIndex={0} role="region" aria-label="Operaciones">
            <table>
              <thead>
                <tr>
                  {TRADE_HEADERS.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {trades.map((t) => (
                  <tr key={`${t.entry_time}-${t.side}`}>
                    <td>{formatDate(t.entry_time)}</td>
                    <td>{formatDate(t.exit_time)}</td>
                    <td>{t.side === "long" ? "Largo" : "Corto"}</td>
                    <td>{t.segment === "in_sample" ? "Prueba" : "Validación"}</td>
                    <td>{formatNumber(t.entry_price)}</td>
                    <td>{formatNumber(t.exit_price)}</td>
                    <td>{formatNumber(t.lots)}</td>
                    <td>{formatMoney(t.pnl)}</td>
                    <td>{formatNumber(t.r_multiple)}</td>
                    <td>{EXIT_REASONS[t.exit_reason] ?? t.exit_reason}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </>
  );
}
