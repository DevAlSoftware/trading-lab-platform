// Revisa una estrategia que viene del almacenamiento o de un archivo importado.
import { TIMEFRAMES } from "@/lib/api";
import { OPERATORS, PRICES } from "./summary";
import { condition, type FormState, type GroupKey, type OperandDraft } from "./strategy";

const GROUPS: GroupKey[] = ["entry_long", "exit_long", "entry_short", "exit_short"];
const TEXTS = [
  "symbol",
  "name",
  "initialBalance",
  "oosPct",
  "stopValue",
  "stopPeriod",
  "rr",
  "riskPct",
] as const;

type Obj = Record<string, unknown>;
const isObject = (value: unknown): value is Obj => typeof value === "object" && value !== null;
const oneOf = (value: unknown, options: readonly string[]) =>
  typeof value === "string" && options.includes(value);
const allText = (value: Obj, keys: readonly string[]) =>
  keys.every((key) => typeof value[key] === "string");

function isOperand(value: unknown): value is OperandDraft {
  return (
    isObject(value) &&
    oneOf(value.kind, ["indicator", "price", "const"]) &&
    allText(value, ["name", "period", "value"]) &&
    oneOf(value.source, Object.keys(PRICES)) &&
    oneOf(value.field, Object.keys(PRICES))
  );
}

const isCondition = (value: unknown) =>
  isObject(value) &&
  oneOf(value.op, Object.keys(OPERATORS)) &&
  isOperand(value.left) &&
  isOperand(value.right);

const isGroup = (value: unknown) =>
  isObject(value) &&
  oneOf(value.mode, ["all", "any"]) &&
  Array.isArray(value.conditions) &&
  value.conditions.every(isCondition);

function isForm(value: unknown): value is FormState {
  if (!isObject(value) || !isObject(value.groups)) return false;
  const groups = value.groups;
  return (
    allText(value, TEXTS) &&
    oneOf(value.timeframe, TIMEFRAMES) &&
    oneOf(value.direction, ["long", "short", "both"]) &&
    oneOf(value.stopType, ["points", "atr"]) &&
    typeof value.useTakeProfit === "boolean" &&
    GROUPS.every((key) => isGroup(groups[key]))
  );
}

/** `null` si no es una estrategia válida. Las condiciones reciben ids nuevos para no chocar. */
export function parseForm(value: unknown): FormState | null {
  if (!isForm(value)) return null;
  const groups = { ...value.groups };
  for (const key of GROUPS) {
    groups[key] = {
      mode: groups[key].mode,
      conditions: groups[key].conditions.map((c) => condition(c.op, c.left, c.right)),
    };
  }
  return { ...value, groups };
}
