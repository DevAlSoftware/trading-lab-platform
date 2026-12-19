import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { Results } from "@/features/laboratorio/Results";
import type { BacktestReport, Metrics } from "@/lib/api";

const metrics: Metrics = {
  trades: 0,
  net_profit: 0,
  return_pct: 0,
  win_rate_pct: 0,
  profit_factor: null,
  avg_win: 0,
  avg_loss: 0,
  expectancy: 0,
  expectancy_r: 0,
  max_drawdown_pct: 0,
  longest_losing_streak: 0,
};

const report: BacktestReport = {
  symbol: "XAUUSD",
  timeframe: "H1",
  data_source: "synthetic",
  bars: 100,
  start: "2020-01-01T00:00:00",
  end: "2020-01-05T00:00:00",
  in_sample: metrics,
  out_of_sample: null,
  buy_and_hold_return_pct: 0,
  equity_curve: [],
  trades: [],
  warnings: [],
  disclaimer: "Aviso que manda la API.",
};

afterEach(cleanup);

describe("aviso de riesgo", () => {
  it("muestra el texto por defecto", () => {
    render(<RiskNotice />);
    expect(screen.getByRole("note").textContent).toContain("no es asesoría de inversión");
  });

  it("aparece en los resultados con el disclaimer de la API", () => {
    render(<Results report={report} />);
    expect(screen.getByRole("note").textContent).toContain(report.disclaimer);
  });
});
