"use client";

import { useEffect, useState } from "react";
import { Results } from "@/components/Results";
import { StrategyForm } from "@/components/StrategyForm";
import {
  getIndicators,
  getInstruments,
  runBacktest,
  type BacktestReport,
  type Instrument,
} from "@/lib/api";
import { INITIAL_STATE, toRequest } from "@/lib/strategy";

export default function Home() {
  const [form, setForm] = useState(INITIAL_STATE);
  const [instruments, setInstruments] = useState<Instrument[]>([]);
  const [indicators, setIndicators] = useState<string[]>([]);
  const [disclaimer, setDisclaimer] = useState("");
  const [report, setReport] = useState<BacktestReport | null>(null);
  const [error, setError] = useState("");
  const [running, setRunning] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    Promise.all([getInstruments(), getIndicators()])
      .then(([list, info]) => {
        setInstruments(list);
        setIndicators(info.indicators);
        setDisclaimer(info.disclaimer);
        setError("");
      })
      .catch((e: Error) => setError(e.message));
  }, [attempt]);

  async function submit() {
    setRunning(true);
    setError("");
    setReport(null);
    try {
      setReport(await runBacktest(toRequest(form)));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setRunning(false);
    }
  }

  return (
    <main>
      <h1>Trading Lab</h1>
      <p>Probá tu estrategia con datos antes de arriesgar un peso.</p>
      {disclaimer && <p className="disclaimer">{disclaimer}</p>}

      <StrategyForm
        form={form}
        instruments={instruments}
        indicators={indicators}
        running={running}
        onChange={setForm}
        onSubmit={submit}
      />

      {error && (
        <div className="error" role="alert">
          <p>{error}</p>
          {instruments.length === 0 && (
            <button type="button" onClick={() => setAttempt(attempt + 1)}>
              Reintentar
            </button>
          )}
        </div>
      )}
      <p className="sr-only" role="status">
        {running ? "Probando la estrategia" : report ? "Resultados listos" : ""}
      </p>
      {report && (
        <section aria-labelledby="results-title">
          <h2 id="results-title">Resultados</h2>
          <Results report={report} />
        </section>
      )}
    </main>
  );
}
