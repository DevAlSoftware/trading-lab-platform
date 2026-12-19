import type { Operator, PriceField } from "@/lib/api";
import { Button } from "@/components/ui/Button";
import { FIELD } from "@/components/ui/field";
import { condition, type GroupDraft, type OperandDraft } from "./strategy";
import { OPERATORS, PRICES } from "./summary";

const SMALL = "min-h-9 px-3 py-1.5 text-sm";

function Options({ values }: { values: Record<string, string> }) {
  return Object.entries(values).map(([value, label]) => (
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
    <div className="flex flex-wrap gap-2">
      <select
        className={FIELD}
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
            className={FIELD}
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
            className={`${FIELD} w-20`}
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
            className={FIELD}
            aria-label={`${label}: calculado sobre`}
            value={draft.source}
            onChange={(e) => set({ source: e.target.value as PriceField })}
          >
            <Options values={PRICES} />
          </select>
        </>
      )}
      {draft.kind === "price" && (
        <select
          className={FIELD}
          aria-label={`${label}: precio`}
          value={draft.field}
          onChange={(e) => set({ field: e.target.value as PriceField })}
        >
          <Options values={PRICES} />
        </select>
      )}
      {draft.kind === "const" && (
        <input
          className={`${FIELD} w-28`}
          aria-label={`${label}: valor`}
          type="number"
          step="any"
          required
          value={draft.value}
          onChange={(e) => set({ value: e.target.value })}
        />
      )}
    </div>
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
    <div className="flex flex-col items-start gap-3">
      {conditions.length > 1 && (
        <label className="flex items-center gap-2">
          Deben cumplirse
          <select
            className={FIELD}
            value={mode}
            onChange={(e) => onChange({ ...group, mode: e.target.value as GroupDraft["mode"] })}
          >
            <option value="all">todas</option>
            <option value="any">alguna</option>
          </select>
        </label>
      )}
      {conditions.map((c, i) => {
        const name = `${title}, condición ${i + 1}`;
        return (
          <div key={c.id} className="flex flex-col items-start gap-2 border-b border-linea pb-3">
            <OperandFields
              label={`${name}, izquierda`}
              draft={c.left}
              indicators={indicators}
              onChange={(left) => update(i, { left })}
            />
            <select
              className={FIELD}
              aria-label={`${name}: comparación`}
              value={c.op}
              onChange={(e) => update(i, { op: e.target.value as Operator })}
            >
              <Options values={OPERATORS} />
            </select>
            <OperandFields
              label={`${name}, derecha`}
              draft={c.right}
              indicators={indicators}
              onChange={(right) => update(i, { right })}
            />
            <Button
              variant="secondary"
              className={SMALL}
              disabled={required && conditions.length === 1}
              aria-label={`Quitar ${name}`}
              onClick={() =>
                onChange({ ...group, conditions: conditions.filter((_, j) => j !== i) })
              }
            >
              Quitar
            </Button>
          </div>
        );
      })}
      <Button
        variant="secondary"
        className={SMALL}
        aria-label={`Agregar condición a ${title}`}
        onClick={() => onChange({ ...group, conditions: [...conditions, condition("gt")] })}
      >
        Agregar condición
      </Button>
    </div>
  );
}
