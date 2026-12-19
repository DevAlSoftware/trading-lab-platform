import { TIMEFRAMES, type Direction, type Instrument, type Timeframe } from "@/lib/api";
import type { FormState, GroupKey } from "@/lib/strategy";
import { ConditionList } from "./ConditionList";

const GROUPS: { key: GroupKey; side: "long" | "short"; title: string; required: boolean }[] = [
  { key: "entry_long", side: "long", title: "Entrada en largo", required: true },
  { key: "exit_long", side: "long", title: "Salida en largo (opcional)", required: false },
  { key: "entry_short", side: "short", title: "Entrada en corto", required: true },
  { key: "exit_short", side: "short", title: "Salida en corto (opcional)", required: false },
];

export function StrategyForm({
  form,
  instruments,
  indicators,
  running,
  onChange,
  onSubmit,
}: {
  form: FormState;
  instruments: Instrument[];
  indicators: string[];
  running: boolean;
  onChange: (next: FormState) => void;
  onSubmit: () => void;
}) {
  const set = (patch: Partial<FormState>) => onChange({ ...form, ...patch });
  const instrument = instruments.find((i) => i.symbol === form.symbol);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <fieldset className="grid">
        <legend>Mercado y prueba</legend>
        <label>
          Instrumento
          <select value={form.symbol} onChange={(e) => set({ symbol: e.target.value })}>
            {instruments.map((i) => (
              <option key={i.symbol} value={i.symbol}>
                {i.symbol}: {i.name}
              </option>
            ))}
          </select>
        </label>
        <label>
          Temporalidad
          <select
            value={form.timeframe}
            onChange={(e) => set({ timeframe: e.target.value as Timeframe })}
          >
            {TIMEFRAMES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Capital inicial (USD)
          <input
            type="number"
            min={1}
            max={10000000}
            step="any"
            required
            value={form.initialBalance}
            onChange={(e) => set({ initialBalance: e.target.value })}
          />
        </label>
        <label>
          % final para validar
          <input
            type="number"
            min={0}
            max={89}
            step={1}
            required
            value={form.oosPct}
            onChange={(e) => set({ oosPct: e.target.value })}
          />
        </label>
        {instrument && (
          <p className="hint full">
            Costos: spread {instrument.spread}, deslizamiento {instrument.slippage}, comisión{" "}
            {instrument.commission_per_lot} por lote. {instrument.note}
          </p>
        )}
      </fieldset>

      <fieldset className="grid">
        <legend>Estrategia</legend>
        <label>
          Nombre
          <input
            required
            maxLength={80}
            value={form.name}
            onChange={(e) => set({ name: e.target.value })}
          />
        </label>
        <label>
          Dirección
          <select
            value={form.direction}
            onChange={(e) => set({ direction: e.target.value as Direction })}
          >
            <option value="long">Solo largo</option>
            <option value="short">Solo corto</option>
            <option value="both">Ambas</option>
          </select>
        </label>
      </fieldset>

      {GROUPS.filter((g) => form.direction === "both" || form.direction === g.side).map((g) => (
        <ConditionList
          key={g.key}
          title={g.title}
          required={g.required}
          group={form.groups[g.key]}
          indicators={indicators}
          onChange={(next) => set({ groups: { ...form.groups, [g.key]: next } })}
        />
      ))}

      <fieldset className="grid">
        <legend>Riesgo</legend>
        <label>
          Stop por
          <select
            value={form.stopType}
            onChange={(e) => set({ stopType: e.target.value as FormState["stopType"] })}
          >
            <option value="atr">múltiplo del ATR</option>
            <option value="points">distancia en puntos</option>
          </select>
        </label>
        <label>
          {form.stopType === "atr" ? "Veces el ATR" : "Puntos"}
          <input
            type="number"
            min={0.0001}
            step="any"
            required
            value={form.stopValue}
            onChange={(e) => set({ stopValue: e.target.value })}
          />
        </label>
        {form.stopType === "atr" && (
          <label>
            Periodo del ATR
            <input
              type="number"
              min={1}
              max={200}
              step={1}
              required
              value={form.stopPeriod}
              onChange={(e) => set({ stopPeriod: e.target.value })}
            />
          </label>
        )}
        <label>
          Riesgo por operación (%, máx. 5)
          <input
            type="number"
            min={0.01}
            max={5}
            step="any"
            required
            value={form.riskPct}
            onChange={(e) => set({ riskPct: e.target.value })}
          />
        </label>
        <label className="check">
          <input
            type="checkbox"
            checked={form.useTakeProfit}
            onChange={(e) => set({ useTakeProfit: e.target.checked })}
          />
          Usar objetivo
        </label>
        {form.useTakeProfit && (
          <label>
            Objetivo (veces el riesgo)
            <input
              type="number"
              min={0.01}
              max={20}
              step="any"
              required
              value={form.rr}
              onChange={(e) => set({ rr: e.target.value })}
            />
          </label>
        )}
      </fieldset>

      <button className="primary" type="submit" disabled={running || instruments.length === 0}>
        {running ? "Probando…" : "Probar estrategia"}
      </button>
    </form>
  );
}
