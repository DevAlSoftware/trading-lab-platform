"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { RunCounter } from "@/features/cuenta/RunCounter";
import {
  ApiError,
  getIndicators,
  getInstruments,
  runBacktest,
  type BacktestReport,
} from "@/lib/api";
import { usePlan } from "@/lib/api/plan";
import { unlockingPlan } from "@/lib/plans";
import { saveStrategy, saveTest } from "@/lib/api/library";
import { registerRun } from "@/lib/api/usage";
import { EXAMPLE_INDICATORS, EXAMPLE_INSTRUMENTS, EXAMPLE_REPORT } from "@/lib/mocks/backtest";
import { Results } from "./Results";
import { StrategyForm } from "./StrategyForm";
import { INITIAL_STATE, toRequest, type FormState } from "./strategy";

interface Run {
  report: BacktestReport;
  request: string;
}

export function Laboratory({ initial }: { initial?: { form: FormState; hypothesis?: string } }) {
  const [draft, setForm] = useState(initial?.form ?? INITIAL_STATE);
  const [hypothesis, setHypothesis] = useState(initial?.hypothesis ?? "");
  const [savedDraft, setSavedDraft] = useState("");
  const [testId, setTestId] = useState("");
  const hasNasdaq = usePlan().can("nasdaq") === "yes";
  // Si el plan deja de incluir el mercado elegido, se vuelve al oro.
  const form = hasNasdaq || draft.symbol !== "NAS100" ? draft : { ...draft, symbol: "XAUUSD" };
  // Si la API no responde, el formulario igual funciona con estas listas.
  const [instruments, setInstruments] = useState(EXAMPLE_INSTRUMENTS);
  const [indicators, setIndicators] = useState(EXAMPLE_INDICATORS);
  const [run, setRun] = useState<Run | null>(null);
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);

  useEffect(() => {
    Promise.all([getInstruments(), getIndicators()])
      .then(([list, info]) => {
        setInstruments(list);
        setIndicators(info.indicators);
      })
      // El problema se avisa al probar.
      .catch(() => {});
  }, []);

  async function submit() {
    setRunning(true);
    setError("");
    setTestId("");
    const body = toRequest(form);
    const request = JSON.stringify(body);
    try {
      const report = await runBacktest(body);
      setRun({ report, request });
      registerRun();
      setTestId(saveTest(form, hypothesis, report));
    } catch (e) {
      if (e instanceof ApiError && e.unavailable) {
        setRun({ report: EXAMPLE_REPORT, request });
      } else {
        setRun(null);
        setError((e as Error).message);
      }
    } finally {
      setRunning(false);
    }
  }

  const snapshot = JSON.stringify([draft, hypothesis]);
  const stale = run !== null && run.request !== JSON.stringify(toRequest(form));

  return (
    <main className="flex flex-col gap-6 px-6 py-8 lg:px-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-linea pb-5">
        <div className="flex flex-col gap-1.5">
          <Eyebrow>El Astillero · Simulador</Eyebrow>
          <h1 className="text-3xl font-bold lg:text-[36px]">Laboratorio de estrategias</h1>
        </div>
        <RunCounter />
      </header>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-4 lg:col-span-5">
          <StrategyForm
            form={form}
            instruments={instruments}
            indicators={indicators}
            running={running}
            hypothesis={hypothesis}
            onHypothesis={setHypothesis}
            nasdaqLockedIn={hasNasdaq ? undefined : unlockingPlan("nasdaq")?.name}
            onChange={setForm}
            onSubmit={submit}
          />
          {draft.symbol !== form.symbol && (
            <p className="rounded-notice border border-lampara px-5 py-3 text-sm">
              Esta estrategia usa Nasdaq, que tu plan no incluye: se probará con Oro.
            </p>
          )}
          <Button
            variant="secondary"
            disabled={savedDraft === snapshot}
            onClick={() => {
              saveStrategy(draft, hypothesis);
              setSavedDraft(snapshot);
            }}
          >
            {savedDraft === snapshot ? "Guardada ✓" : "Guardar estrategia"}
          </Button>
        </div>

        <section aria-label="Resultados" className="flex min-w-0 flex-col gap-5 lg:col-span-7">
          <p className="sr-only" role="status">
            {running ? "Probando la estrategia" : run ? "Resultados listos" : ""}
          </p>

          {error && (
            <p
              role="alert"
              className="rounded-notice border border-coral bg-marea px-5 py-4 text-sm"
            >
              {error}
            </p>
          )}

          {stale && (
            <p className="rounded-notice border border-lampara bg-marea/60 px-5 py-3 text-sm">
              Cambiaste la estrategia: estos resultados son de la versión anterior. Presiona{" "}
              <strong>Probar estrategia</strong> para actualizar.
            </p>
          )}

          {testId && (
            <Link
              href={`/laboratorio/prueba/${testId}`}
              className="text-sm font-semibold text-lampara hover:underline"
            >
              Esta prueba quedó guardada: ver aparte →
            </Link>
          )}

          {run ? (
            <Results key={run.request} report={run.report} />
          ) : (
            <div className="flex flex-col gap-5">
              <Card className="flex flex-col gap-5 p-7">
                <div className="flex flex-col gap-1.5">
                  <Eyebrow>Listo para simular</Eyebrow>
                  <h2 className="text-xl font-bold">¿Cómo leerás tus resultados?</h2>
                  <p className="text-sm text-bruma">
                    Configura el instrumento, las reglas de entrada/salida y el riesgo a la
                    izquierda, luego presiona <strong>Probar estrategia</strong>.
                  </p>
                </div>

                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="rounded-control border border-linea bg-noche/50 p-4">
                    <span className="text-xs font-semibold text-lampara uppercase">
                      1. Prueba y validación
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-bruma">
                      Dividimos los datos en dos tramos para detectar si la estrategia solo memorizó
                      el pasado.
                    </p>
                  </div>
                  <div className="rounded-control border border-linea bg-noche/50 p-4">
                    <span className="text-xs font-semibold text-lampara uppercase">
                      2. Costos reales
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-bruma">
                      Cada entrada descuenta spread, comisión y deslizamiento al abrir la siguiente
                      vela.
                    </p>
                  </div>
                  <div className="rounded-control border border-linea bg-noche/50 p-4">
                    <span className="text-xs font-semibold text-lampara uppercase">
                      3. Riesgo controlado
                    </span>
                    <p className="mt-1 text-xs leading-relaxed text-bruma">
                      Analiza tu caída máxima (drawdown), peor racha y el historial de operaciones.
                    </p>
                  </div>
                </div>
              </Card>

              <RiskNotice variant="results" />
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
