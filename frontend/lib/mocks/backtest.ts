// Resultado de EJEMPLO (cifras del diseño) para cuando la API no responde.
import type { BacktestReport, Instrument, Metrics, Trade } from "@/lib/api";
import { RISK_TEXT } from "@/lib/brand";

export const EXAMPLE_INDICATORS = ["atr", "ema", "rsi", "sma"];

const costs = { commission_per_lot: 0, min_lot: 0.01, note: "Datos de ejemplo." };
export const EXAMPLE_INSTRUMENTS: Instrument[] = [
  { symbol: "XAUUSD", name: "Oro vs. dólar", spread: 0.3, slippage: 0.05, ...costs },
  { symbol: "NAS100", name: "Nasdaq 100 (CFD)", spread: 1, slippage: 0.5, ...costs },
];

const metrics = (patch: Partial<Metrics>): Metrics => ({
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
  ...patch,
});

const trade = (
  day: string,
  exit_reason: string,
  r_multiple: number,
  segment: Trade["segment"],
): Trade => ({
  side: "long",
  segment,
  entry_time: `2024-03-${day}:00:00Z`,
  exit_time: `2024-03-${day}:00:00Z`,
  entry_price: 2000,
  exit_price: 2000 + r_multiple * 10,
  lots: 0.1,
  pnl: r_multiple * 100,
  r_multiple,
  exit_reason,
});

const EQUITY = [
  10000, 10160, 10080, 10480, 10360, 10880, 10760, 11240, 11120, 11560, 11400, 11640, 11360, 11760,
  12090,
];

export const EXAMPLE_REPORT: BacktestReport = {
  symbol: "XAUUSD",
  timeframe: "H1",
  data_source: "example",
  bars: 0,
  start: "2024-01-01T00:00:00Z",
  end: "2024-03-29T00:00:00Z",
  in_sample: metrics({
    trades: 131,
    return_pct: 25.9,
    profit_factor: 1.35,
    max_drawdown_pct: 10.1,
    longest_losing_streak: 7,
  }),
  out_of_sample: metrics({
    trades: 55,
    return_pct: 4.9,
    profit_factor: 1.15,
    max_drawdown_pct: 7.1,
    longest_losing_streak: 6,
  }),
  buy_and_hold_return_pct: 0,
  equity_curve: EQUITY.map((equity, i) => ({
    time: new Date(Date.UTC(2024, 0, 1 + i * 6)).toISOString(),
    equity,
  })),
  trades: [
    trade("14T09", "take_profit", 2, "out_of_sample"),
    trade("15T15", "stop_loss", -1, "out_of_sample"),
    trade("19T11", "stop_loss", -1, "out_of_sample"),
  ],
  warnings: [
    "El retorno del tramo de validación es mucho menor que el de prueba. Puede ser sobreajuste: tu estrategia quizá solo funciona con los datos con que la armaste.",
  ],
  disclaimer: RISK_TEXT.results,
};
