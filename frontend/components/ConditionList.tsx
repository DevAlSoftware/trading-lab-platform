import type { Operator, PriceField } from "@/lib/api";
import { condition, type GroupDraft, type OperandDraft } from "@/lib/strategy";

const OPERATORS: Record<Operator, string> = {
  gt: "es mayor que",
  gte: "es mayor o igual que",
  lt: "es menor que",
  lte: "es menor o igual que",
  crosses_above: "cruza hacia arriba a",
  crosses_below: "cruza hacia abajo a",
};

const PRICES: Record<PriceField, string> = {
  open: "apertura",
  high: "máximo",
  low: "mínimo",
  close: "cierre",
};

function PriceOptions() {
  return Object.entries(PRICES).map(([value, label]) => (
    <option key={value} value={value}>
      {label}
    </option>
  ));
}

function OperandFields({
  label,
  draft,
  indicators,
  onChange,
}: {
  label: string;
  draft: OperandDraft;
  indicators: string[];
  onChange: (next: OperandDraft) => void;
}) {
  const set = (patch: Partial<OperandDraft>) => onChange({ ...draft, ...patch });
  return (
    <span className="operand">
      <select
        aria-label={`${label}: tipo`}
        value={draft.kind}
        onChange={(e) => set({ kind: e.target.value as OperandDraft["kind"] })}
      >
        <option value="indicator">Indicador</option>
        <option value="price">Precio</option>
        <option value="const">Número</option>
      </select>
      {draft.kind === "indicator" && (
        <>
          <select
            aria-label={`${label}: indicador`}
            value={draft.name}
            onChange={(e) => set({ name: e.target.value })}
          >
            {indicators.map((name) => (
              <option key={name} value={name}>
                {name.toUpperCase()}
              </option>
            ))}
          </select>
          <input
            aria-label={`${label}: periodo`}
            type="number"
            min={1}
            max={500}
            step={1}
            required
            value={draft.period}
            onChange={(e) => set({ period: e.target.value })}
          />
          <select
            aria-label={`${label}: calculado sobre`}
            value={draft.source}
            onChange={(e) => set({ source: e.target.value as PriceField })}
          >
            <PriceOptions />
          </select>
        </>
      )}
      {draft.kind === "price" && (
        <select
          aria-label={`${label}: precio`}
          value={draft.field}
          onChange={(e) => set({ field: e.target.value as PriceField })}
        >
          <PriceOptions />
        </select>
      )}
      {draft.kind === "const" && (
        <input
          aria-label={`${label}: valor`}
          type="number"
          step="any"
          required
          value={draft.value}
          onChange={(e) => set({ value: e.target.value })}
        />
      )}
    </span>
  );
}

export function ConditionList({
  title,
  required,
  group,
  indicators,
  onChange,
}: {
  title: string;
  required: boolean;
  group: GroupDraft;
  indicators: string[];
  onChange: (next: GroupDraft) => void;
}) {
  const { conditions, mode } = group;
  const update = (index: number, patch: Partial<GroupDraft["conditions"][number]>) =>
    onChange({
      ...group,
      conditions: conditions.map((c, i) => (i === index ? { ...c, ...patch } : c)),
    });

  return (
    <fieldset>
      <legend>{title}</legend>
      {conditions.length > 1 && (
        <label>
          Deben cumplirse{" "}
          <select
            value={mode}
            onChange={(e) => onChange({ ...group, mode: e.target.value as GroupDraft["mode"] })}
          >
            <option value="all">todas</option>
            <option value="any">alguna</option>
          </select>
        </label>
      )}
      {conditions.length === 0 && <p className="hint">Sin condiciones.</p>}
      {conditions.map((c, i) => (
        <div className="condition" key={c.id}>
          <OperandFields
            label={`${title}, condición ${i + 1}, izquierda`}
            draft={c.left}
            indicators={indicators}
            onChange={(left) => update(i, { left })}
          />
          <select
            aria-label={`${title}, condición ${i + 1}: comparación`}
            value={c.op}
            onChange={(e) => update(i, { op: e.target.value as Operator })}
          >
            {Object.entries(OPERATORS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <OperandFields
            label={`${title}, condición ${i + 1}, derecha`}
            draft={c.right}
            indicators={indicators}
            onChange={(right) => update(i, { right })}
          />
          <button
            type="button"
            disabled={required && conditions.length === 1}
            onClick={() =>
              onChange({ ...group, conditions: conditions.filter((_, j) => j !== i) })
            }
          >
            Quitar
            <span className="sr-only">
              {" "}
              condición {i + 1} de {title}
            </span>
          </button>
        </div>
      ))}
      <button
        type="button"
        onClick={() => onChange({ ...group, conditions: [...conditions, condition("gt")] })}
      >
        Agregar condición<span className="sr-only"> a {title}</span>
      </button>
    </fieldset>
  );
}
