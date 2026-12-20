"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Screen } from "@/components/layout/Screen";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { groupText } from "@/features/laboratorio/summary";
import { toRequest, type FormState } from "@/features/laboratorio/strategy";
import { PlanGate } from "@/features/planes/PlanGate";
import { useStrategies, useTests } from "@/lib/api/library";
import { addWatch } from "@/lib/api/watch";

const LINK = "text-sm font-semibold text-lampara hover:underline";

function ruleOf(form: FormState) {
  const entry = form.direction === "short" ? "entry_short" : "entry_long";
  return `${form.symbol} · ${form.timeframe} · Entrada: ${groupText(form.groups[entry])}`;
}

export function NewWatch() {
  const strategies = useStrategies();
  const tests = useTests();
  const router = useRouter();
  if (!strategies || !tests) return null;
  const tested = new Set(tests.map((t) => JSON.stringify(toRequest(t.form))));

  return (
    <Screen eyebrow="La Vigía" title="Nueva vigilia">
      <PlanGate feature="watch" requireFull>
        <p className="text-sm text-bruma">
          Solo se pueden vigilar estrategias guardadas que ya probaste.
        </p>
        {strategies.length === 0 && (
          <Card>
            <p className="text-sm text-bruma">Todavía no has guardado estrategias.</p>
            <Link href="/laboratorio/nueva" className={LINK}>
              Ir al Laboratorio →
            </Link>
          </Card>
        )}
        <div className="grid gap-5 lg:grid-cols-2">
          {strategies.map((s) => (
            <Card key={s.id}>
              <h2 className="text-lg font-bold">{s.form.name}</h2>
              <p className="text-sm text-bruma">{ruleOf(s.form)}</p>
              {tested.has(JSON.stringify(toRequest(s.form))) ? (
                <div className="mt-auto">
                  <Button
                    onClick={() => {
                      addWatch(s.id, s.form.name, ruleOf(s.form));
                      router.push("/vigilancia");
                    }}
                  >
                    Vigilar
                  </Button>
                </div>
              ) : (
                <Link href={`/laboratorio/nueva?estrategia=${s.id}`} className={LINK}>
                  Pruébala primero →
                </Link>
              )}
            </Card>
          ))}
        </div>
      </PlanGate>
      <RiskNotice variant="watch" />
    </Screen>
  );
}
