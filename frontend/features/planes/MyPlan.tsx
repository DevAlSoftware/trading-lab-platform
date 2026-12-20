"use client";

import Link from "next/link";
import { Screen } from "@/components/layout/Screen";
import { buttonClasses } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { ChoiceGroup } from "@/components/ui/ChoiceGroup";
import { RunCounter } from "@/features/cuenta/RunCounter";
import { canChoosePlan, setPlan, usePlan } from "@/lib/api/plan";
import { comparisonRows, PLANS } from "@/lib/plans";

export function MyPlan() {
  const plan = usePlan();
  const rows = comparisonRows();
  const next = PLANS[PLANS.findIndex((p) => p.id === plan.id) + 1];
  const unlocks = next ? rows.filter((r) => r.values[next.id] !== r.values[plan.id]) : [];

  return (
    <Screen eyebrow="Tu cuenta" title="Mi plan">
      <Card accent="lampara">
        <Eyebrow>Plan actual</Eyebrow>
        <h2 className="text-2xl font-bold">{plan.name}</h2>
        <p className="text-sm text-bruma">{plan.summary}</p>
        <RunCounter />
      </Card>

      <div className="grid gap-5 lg:grid-cols-2">
        <Card>
          <Eyebrow>Qué incluye</Eyebrow>
          <dl className="flex flex-col gap-2 text-sm">
            {rows.map((row) => (
              <div key={row.name} className="flex justify-between gap-4">
                <dt className="text-bruma">{row.name}</dt>
                <dd className="text-right font-medium">{row.values[plan.id]}</dd>
              </div>
            ))}
          </dl>
        </Card>
        <Card>
          <Eyebrow>{next ? `Qué se desbloquea en ${next.name}` : "Plan más completo"}</Eyebrow>
          {next ? (
            <ul className="flex flex-col gap-2 text-sm">
              {unlocks.map((row) => (
                <li key={row.name} className="flex justify-between gap-4">
                  <span className="text-bruma">{row.name}</span>
                  <span className="text-right font-medium">{row.values[next.id]}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-bruma">Ya tienes todo lo que hay disponible hoy.</p>
          )}
          <Link href="/planes" className={buttonClasses("secondary", "mt-auto self-start")}>
            Comparar planes
          </Link>
        </Card>
      </div>

      {canChoosePlan() && (
        <Card accent="bahia">
          <Eyebrow>Solo en desarrollo</Eyebrow>
          <ChoiceGroup
            label="Simular plan"
            value={plan.id}
            onChange={setPlan}
            options={PLANS.map((p) => ({ value: p.id, label: p.name }))}
          />
        </Card>
      )}
    </Screen>
  );
}
