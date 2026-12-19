"use client";

import { useEffect, useState } from "react";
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
import { registerRun } from "@/lib/api/usage";
import { EXAMPLE_INDICATORS, EXAMPLE_INSTRUMENTS, EXAMPLE_REPORT } from "@/lib/mocks/backtest";
import { Results } from "./Results";
import { StrategyForm } from "./StrategyForm";
import { INITIAL_STATE, toRequest } from "./strategy";

interface Run {
  report: BacktestReport;
  request: string;
}

export function Laboratory() {
  const [form, setForm] = useState(INITIAL_STATE);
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
    const body = toRequest(form);
    const request = JSON.stringify(body);
    try {
      setRun({ report: await runBacktest(body), request });
      registerRun();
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

  const stale = run !== null && run.request !== JSON.stringify(toRequest(form));

  return (
    <main className="flex flex-col gap-6 px-6 py-9 lg:px-10">
      <div className="flex flex-col gap-2">
        <Eyebrow>El Astillero</Eyebrow>
        <h1 className="text-[40px] leading-tight font-bold">Laboratorio de estrategias</h1>
      </div>

      <div className="flex flex-wrap items-start gap-5">
        <div className="flex flex-[1_1_320px] flex-col gap-3">
          <StrategyForm
            form={form}
            instruments={instruments}
            indicators={indicators}
            running={running}
            onChange={setForm}
            onSubmit={submit}
          />
          <RunCounter />
        </div>

        <section aria-label="Resultados" className="flex min-w-0 flex-[2_1_460px] flex-col gap-5">
          <p className="sr-only" role="status">
            {running ? "Probando la estrategia" : run ? "Resultados listos" : ""}
          </p>
          {error && (
            <p role="alert" className="rounded-notice border border-coral bg-marea px-5 py-4">
              {error}
            </p>
          )}
          {stale && (
            <p className="rounded-notice border border-lampara px-5 py-3 text-sm">
              Cambiaste la estrategia: estos resultados son de la versión anterior.
            </p>
          )}
          {run ? (
            <Results key={run.request} report={run.report} />
          ) : (
            <>
              <Card>
                <p className="text-bruma">
                  Armá tus reglas y tocá «Probar estrategia» para ver cómo se habrían comportado.
                </p>
              </Card>
              <RiskNotice variant="results" />
            </>
          )}
        </section>
      </div>
    </main>
  );
}
