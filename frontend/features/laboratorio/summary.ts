// Frases que describen las reglas. Solo describen: nunca aconsejan.
import type { Operator, PriceField } from "@/lib/api";
import type { GroupDraft, OperandDraft } from "./strategy";

export const OPERATORS: Record<Operator, string> = {
  gt: "es mayor que",
  gte: "es mayor o igual que",
  lt: "es menor que",
  lte: "es menor o igual que",
  crosses_above: "cruza hacia arriba",
  crosses_below: "cruza hacia abajo",
};

export const PRICES: Record<PriceField, string> = {
  open: "apertura",
  high: "máximo",
  low: "mínimo",
  close: "cierre",
};

export function operandLabel(o: OperandDraft) {
  if (o.kind === "const") return o.value;
  if (o.kind === "price") return `Precio (${PRICES[o.field]})`;
  const source = o.source === "close" ? "" : ` (${PRICES[o.source]})`;
  return `${o.name.toUpperCase()} ${o.period}${source}`;
}

export const joiner = (group: GroupDraft) => (group.mode === "all" ? "y" : "o");

export const groupText = (group: GroupDraft) =>
  group.conditions
    .map((c) => `${operandLabel(c.left)} ${OPERATORS[c.op]} ${operandLabel(c.right)}`)
    .join(` ${joiner(group)} `) || "Sin regla";
