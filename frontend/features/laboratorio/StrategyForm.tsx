import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { ChoiceGroup } from "@/components/ui/ChoiceGroup";
import { FIELD } from "@/components/ui/field";
import type { Direction, Instrument, Timeframe } from "@/lib/api";
import { ConditionList } from "./ConditionList";
import { Disclosure } from "./Disclosure";
import { RuleText } from "./RuleText";
import type { FormState, GroupKey } from "./strategy";

const MARKETS: Record<string, string> = { XAUUSD: "Oro", NAS100: "Nasdaq" };
const TIMEFRAMES: Timeframe[] = ["M15", "H1", "H4", "D1"];
const RULES: { key: GroupKey; side: "long" | "short"; title: string; required: boolean }[] = [
  { key: "entry_long", side: "long", title: "Entrada (largo)", required: true },
  { key: "exit_long", side: "long", title: "Salida (largo)", required: false },
  { key: "entry_short", side: "short", title: "Entrada (corto)", required: true },
  { key: "exit_short", side: "short", title: "Salida (corto)", required: false },
];
const BOX = "rounded-control border border-linea bg-noche px-3.5 py-3 text-[15px]";
const LABEL = "flex flex-col gap-1.5 text-bruma";

function NumberField({
  label,
  value,
  onChange,
  ...limits
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  min: number;
  max?: number;
  step: number | "any";
}) {
  return (
    <label className={LABEL}>
      {label}
      <input
        className={`${FIELD} text-espuma`}
        type="number"
        required
        value={value}
        onChange={(e) => onChange(e.target.value)}
        {...limits}
      />
    </label>
  );
}

export function StrategyForm({
  form,
  instruments,
  indicators,
  running,
  hypothesis,
  onHypothesis,
  nasdaqLockedIn,
  onChange,
  onSubmit,
}: {
  form: FormState;
  instruments: Instrument[];
  indicators: string[];
  running: boolean;
  hypothesis: string;
  onHypothesis: (value: string) => void;
  /** Nombre del plan que abre Nasdaq, si el actual no lo incluye. */
  nasdaqLockedIn?: string;
  onChange: (next: FormState) => void;
  onSubmit: () => void;
}) {
  const set = (patch: Partial<FormState>) => onChange({ ...form, ...patch });
  const instrument = instruments.find((i) => i.symbol === form.symbol);

  return (
    <form
      className="flex flex-col gap-5 rounded-card border border-linea bg-marea p-6"
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit();
      }}
    >
      <h2 className="text-xl font-bold">Tu estrategia</h2>
      <ChoiceGroup
        label="Mercado"
        value={form.symbol}
        onChange={(symbol) => set({ symbol })}
        options={instruments.map((i) => ({
          value: i.symbol,
          label: `${MARKETS[i.symbol] ?? i.name} · ${i.symbol}`,
          locked: Boolean(nasdaqLockedIn) && i.symbol === "NAS100",
        }))}
      />
      {nasdaqLockedIn && (
        <Link href="/planes" className="-mt-3 text-sm font-semibold text-lampara hover:underline">
          Nasdaq: disponible en {nasdaqLockedIn} →
        </Link>
      )}
      <ChoiceGroup
        label="Temporalidad"
        value={form.timeframe}
        onChange={(timeframe) => set({ timeframe })}
        options={TIMEFRAMES.map((t) => ({ value: t, label: t }))}
      />

      {RULES.filter((r) => form.direction === "both" || form.direction === r.side).map((rule) => (
        <div key={rule.key} className="flex flex-col gap-2">
          <span className="text-sm text-bruma">{rule.title}</span>
          <p className={BOX}>
            <RuleText group={form.groups[rule.key]} />
          </p>
          <Disclosure label={`Cambiar ${rule.title.toLowerCase()}`}>
            <ConditionList
              title={rule.title}
              required={rule.required}
              group={form.groups[rule.key]}
              indicators={indicators}
              onChange={(next) => set({ groups: { ...form.groups, [rule.key]: next } })}
            />
          </Disclosure>
        </div>
      ))}

      <div className="flex flex-col gap-2">
        <span className="text-sm text-bruma">Protección</span>
        <p className={BOX}>
          Stop loss:{" "}
          <strong className="text-coral">
            {form.stopType === "atr"
              ? `${form.stopValue} × ATR(${form.stopPeriod})`
              : `${form.stopValue} puntos`}
          </strong>{" "}
          · Objetivo:{" "}
          <strong className="text-bahia">{form.useTakeProfit ? `${form.rr} R` : "sin"}</strong>
        </p>
        <Disclosure label="Cambiar protección">
          <label className={LABEL}>
            Stop por
            <select
              className={`${FIELD} text-espuma`}
              value={form.stopType}
              onChange={(e) => set({ stopType: e.target.value as FormState["stopType"] })}
            >
              <option value="atr">múltiplo del ATR</option>
              <option value="points">distancia en puntos</option>
            </select>
          </label>
          <NumberField
            label={form.stopType === "atr" ? "Veces el ATR" : "Puntos"}
            value={form.stopValue}
            onChange={(stopValue) => set({ stopValue })}
            min={0.0001}
            step="any"
          />
          {form.stopType === "atr" && (
            <NumberField
              label="Periodo del ATR"
              value={form.stopPeriod}
              onChange={(stopPeriod) => set({ stopPeriod })}
              min={1}
              max={200}
              step={1}
            />
          )}
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="size-4 accent-lampara"
              checked={form.useTakeProfit}
              onChange={(e) => set({ useTakeProfit: e.target.checked })}
            />
            Usar objetivo
          </label>
          {form.useTakeProfit && (
            <NumberField
              label="Objetivo (veces el riesgo)"
              value={form.rr}
              onChange={(rr) => set({ rr })}
              min={0.01}
              max={20}
              step="any"
            />
          )}
        </Disclosure>
      </div>

      <label className="flex flex-col gap-2 text-sm text-bruma">
        <span>
          Riesgo por operación: <strong className="text-espuma">{form.riskPct} %</strong> (tope 5 %)
        </span>
        <input
          type="range"
          min={0.5}
          max={5}
          step={0.5}
          value={form.riskPct}
          onChange={(e) => set({ riskPct: e.target.value })}
          className="w-full accent-lampara"
        />
      </label>

      <Disclosure label="Más opciones">
        <label className={LABEL}>
          Nombre
          <input
            className={`${FIELD} text-espuma`}
            required
            maxLength={80}
            value={form.name}
            onChange={(e) => set({ name: e.target.value })}
          />
        </label>
        <label className={LABEL}>
          Dirección
          <select
            className={`${FIELD} text-espuma`}
            value={form.direction}
            onChange={(e) => set({ direction: e.target.value as Direction })}
          >
            <option value="long">Solo largo</option>
            <option value="short">Solo corto</option>
            <option value="both">Ambas</option>
          </select>
        </label>
        <NumberField
          label="Capital inicial (USD)"
          value={form.initialBalance}
          onChange={(initialBalance) => set({ initialBalance })}
          min={1}
          max={10000000}
          step="any"
        />
        <NumberField
          label="% final para validar"
          value={form.oosPct}
          onChange={(oosPct) => set({ oosPct })}
          min={0}
          max={89}
          step={1}
        />
      </Disclosure>

      {instrument && (
        <p className="text-[13px] text-bruma">
          Costos: spread {instrument.spread}, deslizamiento {instrument.slippage}, comisión{" "}
          {instrument.commission_per_lot} por lote. {instrument.note}
        </p>
      )}

      <label className={LABEL}>
        ¿Qué esperas que pase? (opcional)
        <textarea
          className={`${FIELD} py-2 text-espuma`}
          rows={3}
          maxLength={500}
          value={hypothesis}
          onChange={(e) => onHypothesis(e.target.value)}
        />
      </label>

      <Button type="submit" className="text-[17px]" disabled={running}>
        {running ? "Probando…" : "Probar estrategia"}
      </Button>
    </form>
  );
}
