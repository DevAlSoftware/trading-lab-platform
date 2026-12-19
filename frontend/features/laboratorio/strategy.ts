// Estado del formulario (texto mientras se edita) y su conversión al JSON de la API.
import type {
  BacktestRequest,
  Condition,
  Direction,
  Group,
  Operand,
  Operator,
  PriceField,
  Timeframe,
} from "@/lib/api";

export interface OperandDraft {
  kind: Operand["kind"];
  name: string;
  period: string;
  source: PriceField;
  field: PriceField;
  value: string;
}

export interface ConditionDraft {
  id: string;
  left: OperandDraft;
  op: Operator;
  right: OperandDraft;
}

export interface GroupDraft {
  mode: "all" | "any";
  conditions: ConditionDraft[];
}

export type GroupKey = "entry_long" | "exit_long" | "entry_short" | "exit_short";

export interface FormState {
  symbol: string;
  timeframe: Timeframe;
  initialBalance: string;
  oosPct: string;
  name: string;
  direction: Direction;
  groups: Record<GroupKey, GroupDraft>;
  stopType: "points" | "atr";
  stopValue: string;
  stopPeriod: string;
  useTakeProfit: boolean;
  rr: string;
  riskPct: string;
}

export function operand(patch: Partial<OperandDraft> = {}): OperandDraft {
  return {
    kind: "indicator",
    name: "ema",
    period: "20",
    source: "close",
    field: "close",
    value: "0",
    ...patch,
  };
}

let nextId = 0;

export function condition(
  op: Operator,
  left = operand(),
  right = operand({ period: "50" }),
): ConditionDraft {
  return { id: `c${nextId++}`, op, left, right };
}

// Precargado con examples/ema_cross.json.
export const INITIAL_STATE: FormState = {
  symbol: "XAUUSD",
  timeframe: "H1",
  initialBalance: "10000",
  oosPct: "30",
  name: "Cruce de medias 20/50",
  direction: "long",
  groups: {
    entry_long: { mode: "all", conditions: [condition("crosses_above")] },
    exit_long: { mode: "all", conditions: [condition("crosses_below")] },
    entry_short: { mode: "all", conditions: [condition("crosses_below")] },
    exit_short: { mode: "all", conditions: [condition("crosses_above")] },
  },
  stopType: "atr",
  stopValue: "2",
  stopPeriod: "14",
  useTakeProfit: true,
  rr: "2",
  riskPct: "1",
};

function toOperand(draft: OperandDraft): Operand {
  switch (draft.kind) {
    case "indicator":
      return {
        kind: "indicator",
        name: draft.name,
        period: Number(draft.period),
        source: draft.source,
      };
    case "price":
      return { kind: "price", field: draft.field };
    case "const":
      return { kind: "const", value: Number(draft.value) };
  }
}

function toGroup({ mode, conditions }: GroupDraft): Group | null {
  if (conditions.length === 0) return null;
  const list: Condition[] = conditions.map((c) => ({
    left: toOperand(c.left),
    op: c.op,
    right: toOperand(c.right),
  }));
  return mode === "all" ? { all: list } : { any: list };
}

export function toRequest(form: FormState): BacktestRequest {
  const long = form.direction !== "short";
  const short = form.direction !== "long";
  return {
    symbol: form.symbol,
    timeframe: form.timeframe,
    initial_balance: Number(form.initialBalance),
    oos_fraction: Number(form.oosPct) / 100,
    strategy: {
      name: form.name,
      direction: form.direction,
      entry_long: long ? toGroup(form.groups.entry_long) : null,
      exit_long: long ? toGroup(form.groups.exit_long) : null,
      entry_short: short ? toGroup(form.groups.entry_short) : null,
      exit_short: short ? toGroup(form.groups.exit_short) : null,
      stop_loss: {
        type: form.stopType,
        value: Number(form.stopValue),
        // El periodo solo aplica al stop por ATR.
        period: form.stopType === "atr" ? Number(form.stopPeriod) : 14,
      },
      take_profit: form.useTakeProfit ? { rr: Number(form.rr) } : null,
      risk_per_trade_pct: Number(form.riskPct),
    },
  };
}
