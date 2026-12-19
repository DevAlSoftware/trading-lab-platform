// Tipos que calcan los DTOs del backend (application/dto.py y domain/rules.py).

export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

export const TIMEFRAMES = ["M5", "M15", "M30", "H1", "H4", "D1"] as const;
export type Timeframe = (typeof TIMEFRAMES)[number];

export type PriceField = "open" | "high" | "low" | "close";
export type Operator = "gt" | "gte" | "lt" | "lte" | "crosses_above" | "crosses_below";
export type Direction = "long" | "short" | "both";

export type Operand =
  | { kind: "indicator"; name: string; period: number; source: PriceField }
  | { kind: "price"; field: PriceField }
  | { kind: "const"; value: number };

export interface Condition {
  left: Operand;
  op: Operator;
  right: Operand;
}

export type Group = { all: Condition[] } | { any: Condition[] };

export interface Strategy {
  name: string;
  direction: Direction;
  entry_long: Group | null;
  entry_short: Group | null;
  exit_long: Group | null;
  exit_short: Group | null;
  stop_loss: { type: "points" | "atr"; value: number; period: number };
  take_profit: { rr: number } | null;
  risk_per_trade_pct: number;
}

export interface BacktestRequest {
  symbol: string;
  timeframe: Timeframe;
  strategy: Strategy;
  initial_balance: number;
  oos_fraction: number;
}

export interface Metrics {
  trades: number;
  net_profit: number;
  return_pct: number;
  win_rate_pct: number;
  profit_factor: number | null;
  avg_win: number;
  avg_loss: number;
  expectancy: number;
  expectancy_r: number;
  max_drawdown_pct: number;
  longest_losing_streak: number;
}

export interface Trade {
  side: "long" | "short";
  segment: "in_sample" | "out_of_sample";
  entry_time: string;
  exit_time: string;
  entry_price: number;
  exit_price: number;
  lots: number;
  pnl: number;
  r_multiple: number;
  exit_reason: string;
}

export interface EquityPoint {
  time: string;
  equity: number;
}

export interface BacktestReport {
  symbol: string;
  timeframe: Timeframe;
  data_source: string;
  bars: number;
  start: string;
  end: string;
  in_sample: Metrics;
  out_of_sample: Metrics | null;
  buy_and_hold_return_pct: number;
  equity_curve: EquityPoint[];
  trades: Trade[];
  warnings: string[];
  disclaimer: string;
}

export interface Instrument {
  symbol: string;
  name: string;
  spread: number;
  slippage: number;
  commission_per_lot: number;
  min_lot: number;
  note: string;
}

export class ApiError extends Error {
  constructor(
    message: string,
    /** Sin respuesta o error del servidor: se pueden mostrar datos de ejemplo. */
    readonly unavailable: boolean,
  ) {
    super(message);
  }
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, init);
  } catch {
    throw new ApiError(`No se pudo conectar con la API en ${API_URL}.`, true);
  }
  if (!response.ok) {
    throw new ApiError(await errorMessage(response), response.status >= 500);
  }
  return (await response.json()) as T;
}

// Los errores de dominio traen `detail` como texto; los de validación, como lista.
async function errorMessage(response: Response): Promise<string> {
  const body = await response.json().catch(() => null);
  const detail: unknown = body?.detail;
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail)) {
    return detail
      .map((e: { loc?: unknown[]; msg?: string }) => `${e.loc?.slice(1).join(".")}: ${e.msg}`)
      .join(" · ");
  }
  return `Error ${response.status} de la API.`;
}

export const getInstruments = () => request<Instrument[]>("/instruments");

export const getIndicators = () =>
  request<{ indicators: string[]; disclaimer: string }>("/indicators");

export const runBacktest = (body: BacktestRequest) =>
  request<BacktestReport>("/backtests/run", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
