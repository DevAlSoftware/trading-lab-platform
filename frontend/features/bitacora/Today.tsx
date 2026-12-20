"use client";

import Link from "next/link";
import { useState } from "react";
import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { ChoiceGroup } from "@/components/ui/ChoiceGroup";
import { FIELD } from "@/components/ui/field";
import { RiskNotice } from "@/components/ui/RiskNotice";
import {
  dayStatus,
  MOODS,
  saveCheckIn,
  saveLimits,
  streak,
  useDiscipline,
  type Discipline,
  type Mood,
} from "@/lib/api/discipline";
import { localDate } from "@/lib/dates";

export function StreakText({ data }: { data: Discipline }) {
  const { days, shieldUsed } = streak(data.checkIns.map((c) => c.date));
  return (
    <>
      <p className="font-title text-4xl font-bold">
        {days}{" "}
        <span className="text-lg font-normal text-bruma">
          {days === 1 ? "día seguido" : "días seguidos"}
        </span>
      </p>
      <p className="text-sm text-bruma">
        {shieldUsed ? "Escudo de descanso usado." : "Tienes 1 escudo de descanso."}
      </p>
    </>
  );
}

function CheckInCard({ data }: { data: Discipline }) {
  const saved = data.checkIns.find((c) => c.date === localDate());
  const [mood, setMood] = useState<Mood>(saved?.mood ?? "Tranquilo");
  const [hasPlan, setHasPlan] = useState(saved?.hasPlan ?? false);
  return (
    <Card accent="lampara">
      <Eyebrow>Check-in de hoy</Eyebrow>
      <ChoiceGroup
        label="¿Cómo llegas?"
        value={mood}
        onChange={setMood}
        options={MOODS.map((m) => ({ value: m, label: m }))}
      />
      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          className="size-4 accent-lampara"
          checked={hasPlan}
          onChange={(e) => setHasPlan(e.target.checked)}
        />
        Tengo claro mi plan para hoy
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <Button onClick={() => saveCheckIn(mood, hasPlan)}>
          {saved ? "Actualizar check-in" : "Guardar check-in"}
        </Button>
        {saved && (
          <span role="status" className="text-sm text-bruma">
            Hoy ya quedó anotado.
          </span>
        )}
      </div>
    </Card>
  );
}

function LimitsCard({ data }: { data: Discipline }) {
  const [trades, setTrades] = useState(String(data.limits.maxTrades));
  const [loss, setLoss] = useState(String(data.limits.maxDailyLossPct));
  const today = dayStatus(data);
  return (
    <Card accent={today.reached ? "coral" : "none"}>
      <Eyebrow>Límites del día</Eyebrow>
      <p className="text-sm">
        Hoy: {today.trades} de {data.limits.maxTrades} operaciones · pérdida {today.lossPct} % de{" "}
        {data.limits.maxDailyLossPct} %
      </p>
      {today.reached && (
        <p role="alert" className="text-sm font-semibold text-coral">
          Llegaste a tu límite de hoy. Es momento de parar.
        </p>
      )}
      <form
        className="flex flex-wrap items-end gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          saveLimits({ maxTrades: Number(trades), maxDailyLossPct: Number(loss) });
        }}
      >
        <label className="flex flex-col gap-1.5 text-sm text-bruma">
          Máximo de operaciones
          <input
            className={`${FIELD} text-espuma`}
            type="number"
            required
            min={1}
            max={50}
            step={1}
            value={trades}
            onChange={(e) => setTrades(e.target.value)}
          />
        </label>
        <label className="flex flex-col gap-1.5 text-sm text-bruma">
          Pérdida máxima (%)
          <input
            className={`${FIELD} text-espuma`}
            type="number"
            required
            min={0.1}
            max={100}
            step="any"
            value={loss}
            onChange={(e) => setLoss(e.target.value)}
          />
        </label>
        <Button type="submit" variant="secondary">
          Guardar límites
        </Button>
      </form>
    </Card>
  );
}

export function Today() {
  const data = useDiscipline();
  if (!data) return null;
  return (
    <Screen eyebrow="La Torre · Psicotrading" title="Disciplina y control">
      <div className="grid items-start gap-5 lg:grid-cols-2">
        <CheckInCard data={data} />
        <LimitsCard data={data} />
        <Card>
          <Eyebrow>Racha de disciplina</Eyebrow>
          <StreakText data={data} />
        </Card>
        <Card>
          <Eyebrow>Teoría</Eyebrow>
          <Link
            href="/aprender/ruta/3"
            className="text-sm font-semibold text-lampara hover:underline"
          >
            Aprende la teoría: ruta Mente y disciplina →
          </Link>
          <p className="text-[13px] text-bruma">Tu bitácora se guarda solo en este navegador.</p>
        </Card>
      </div>
      <RiskNotice variant="panel" />
    </Screen>
  );
}
