"use client";

import { useState } from "react";
import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { ChoiceGroup } from "@/components/ui/ChoiceGroup";
import { FIELD } from "@/components/ui/field";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { PlanGate } from "@/features/planes/PlanGate";
import {
  addEntry,
  dayStatus,
  saveReview,
  useDiscipline,
  type Discipline,
} from "@/lib/api/discipline";
import { usePlan } from "@/lib/api/plan";
import { localDate, shiftDay } from "@/lib/dates";
import { formatNumber } from "@/lib/format";

const LABEL = "flex flex-col gap-1.5 text-sm text-bruma";
const EMPTY = { market: "XAUUSD", resultPct: "0", followedPlan: true, text: "" };

function EntryForm() {
  const [form, setForm] = useState(EMPTY);
  const hasNasdaq = usePlan().can("nasdaq") === "yes";
  const set = (patch: Partial<typeof EMPTY>) => setForm({ ...form, ...patch });
  return (
    <form
      className="flex flex-col gap-4 rounded-card border border-linea bg-marea p-7"
      onSubmit={(e) => {
        e.preventDefault();
        addEntry({
          ...form,
          kind: "trade",
          resultPct: Number(form.resultPct),
          text: form.text.trim(),
        });
        setForm(EMPTY);
      }}
    >
      <h2 className="text-xl font-bold">Anotar una operación</h2>
      <ChoiceGroup
        label="Mercado"
        value={form.market}
        onChange={(market) => set({ market })}
        options={[
          { value: "XAUUSD", label: "Oro" },
          { value: "NAS100", label: "Nasdaq", locked: !hasNasdaq },
        ]}
      />
      <label className={LABEL}>
        Resultado (% de la cuenta, negativo si perdiste)
        <input
          className={`${FIELD} text-espuma`}
          type="number"
          required
          min={-100}
          max={1000}
          step="any"
          value={form.resultPct}
          onChange={(e) => set({ resultPct: e.target.value })}
        />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          className="size-4 accent-lampara"
          checked={form.followedPlan}
          onChange={(e) => set({ followedPlan: e.target.checked })}
        />
        Respeté mi plan
      </label>
      <label className={LABEL}>
        ¿Por qué la hiciste y cómo te sentiste?
        <textarea
          className={`${FIELD} py-2 text-espuma`}
          rows={3}
          required
          maxLength={1000}
          value={form.text}
          onChange={(e) => set({ text: e.target.value })}
        />
      </label>
      <Button type="submit">Guardar en el diario</Button>
    </form>
  );
}

function Entries({ data }: { data: Discipline }) {
  return (
    <Card>
      <Eyebrow>Tus anotaciones</Eyebrow>
      {data.entries.length === 0 && (
        <p className="text-sm text-bruma">Todavía no has anotado nada.</p>
      )}
      <ul className="flex flex-col gap-3">
        {data.entries.map((entry) => (
          <li key={entry.id} className="border-b border-linea pb-3 text-sm last:border-0">
            <p className="text-bruma">
              {entry.date} · {entry.market}
              {entry.kind === "trade"
                ? ` · ${formatNumber(entry.resultPct)} % · ${entry.followedPlan ? "Siguió el plan" : "Fuera del plan"}`
                : " · Nota"}
            </p>
            <p>{entry.text}</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export function Journal() {
  const data = useDiscipline();
  if (!data) return null;
  return (
    <Screen eyebrow="La Torre" title="Diario de operaciones">
      <PlanGate feature="journal" requireFull>
        <div className="grid items-start gap-5 lg:grid-cols-2">
          <EntryForm />
          <Entries data={data} />
        </div>
      </PlanGate>
      <RiskNotice variant="panel" />
    </Screen>
  );
}

/** Resume el proceso de los últimos siete días; no suma ganancias. */
export function weekSummary(data: Discipline, today = localDate()) {
  const days = Array.from({ length: 7 }, (_, i) => shiftDay(today, -i));
  const trades = data.entries.filter((e) => e.kind === "trade" && days.includes(e.date));
  return {
    checkIns: data.checkIns.filter((c) => days.includes(c.date)).length,
    trades: trades.length,
    followedPlan: trades.filter((e) => e.followedPlan).length,
    daysOverLimit: days.filter((day) => {
      const status = dayStatus(data, day);
      // Llegar justo al límite es respetarlo.
      return status.trades > data.limits.maxTrades || status.lossPct > data.limits.maxDailyLossPct;
    }).length,
  };
}

function ReviewForm({ data }: { data: Discipline }) {
  const saved = data.reviews.find((r) => r.date === localDate());
  const [text, setText] = useState(saved?.text ?? "");
  return (
    <form
      className="flex flex-col gap-4 rounded-card border border-linea bg-marea p-7"
      onSubmit={(e) => {
        e.preventDefault();
        saveReview(text.trim());
      }}
    >
      <label className={LABEL}>
        ¿Qué aprendiste y qué vas a cambiar?
        <textarea
          className={`${FIELD} py-2 text-espuma`}
          rows={4}
          required
          maxLength={2000}
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </label>
      <Button type="submit">Guardar revisión</Button>
      {saved && (
        <p role="status" className="text-sm text-bruma">
          Revisión de hoy guardada.
        </p>
      )}
    </form>
  );
}

export function WeeklyReview() {
  const data = useDiscipline();
  if (!data) return null;
  const week = weekSummary(data);
  const rows: [string, string][] = [
    ["Días con check-in", `${week.checkIns} de 7`],
    ["Operaciones anotadas", `${week.trades}`],
    ["Siguiendo tu plan", `${week.followedPlan} de ${week.trades}`],
    ["Días en que pasaste tus límites", `${week.daysOverLimit}`],
  ];
  return (
    <Screen eyebrow="La Torre" title="Revisión semanal">
      <PlanGate feature="journal" requireFull>
        <Card>
          <Eyebrow>Últimos 7 días</Eyebrow>
          <dl className="grid grid-cols-2 gap-2 text-sm">
            {rows.map(([name, value]) => (
              <div key={name} className="col-span-2 flex justify-between gap-4">
                <dt className="text-bruma">{name}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <ReviewForm data={data} />
      </PlanGate>
      <RiskNotice variant="panel" />
    </Screen>
  );
}
