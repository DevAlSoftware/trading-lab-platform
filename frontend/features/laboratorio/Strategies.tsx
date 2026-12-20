"use client";

import Link from "next/link";
import { useState } from "react";
import { Screen } from "@/components/layout/Screen";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { Table } from "@/components/ui/Table";
import {
  duplicateStrategy,
  exportStrategies,
  importStrategies,
  removeStrategy,
  useStrategies,
  useTests,
  type SavedStrategy,
  type SavedTest,
} from "@/lib/api/library";
import { usePlan } from "@/lib/api/plan";
import { formatNumber } from "@/lib/format";
import { groupText } from "./summary";
import { toRequest, type FormState } from "./strategy";

const SMALL = "px-4 py-2 text-sm";
const DIRECTIONS = { long: "Solo largo", short: "Solo corto", both: "Ambas" };

function download(content: string) {
  const url = URL.createObjectURL(new Blob([content], { type: "application/json" }));
  const link = document.createElement("a");
  link.href = url;
  link.download = "faro-estrategias.json";
  link.click();
  URL.revokeObjectURL(url);
}

/** La última prueba hecha exactamente con estas reglas. */
function testOf(form: FormState, tests: SavedTest[]) {
  const request = JSON.stringify(toRequest(form));
  return tests.find((t) => JSON.stringify(toRequest(t.form)) === request);
}

function Comparison({ pair, tests }: { pair: SavedStrategy[]; tests: SavedTest[] }) {
  const percent = (value: number | undefined) =>
    value === undefined ? "Sin prueba" : `${formatNumber(value)} %`;
  const rows: [string, (form: FormState) => string][] = [
    ["Mercado", (f) => f.symbol],
    ["Temporalidad", (f) => f.timeframe],
    ["Dirección", (f) => DIRECTIONS[f.direction]],
    ["Entrada (largo)", (f) => (f.direction === "short" ? "—" : groupText(f.groups.entry_long))],
    ["Salida (largo)", (f) => (f.direction === "short" ? "—" : groupText(f.groups.exit_long))],
    ["Entrada (corto)", (f) => (f.direction === "long" ? "—" : groupText(f.groups.entry_short))],
    ["Salida (corto)", (f) => (f.direction === "long" ? "—" : groupText(f.groups.exit_short))],
    ["Stop", (f) => `${f.stopValue} ${f.stopType === "atr" ? "× ATR" : "puntos"}`],
    ["Objetivo", (f) => (f.useTakeProfit ? `${f.rr} R` : "Sin objetivo")],
    ["Riesgo por operación", (f) => `${f.riskPct} %`],
    ["Retorno en prueba", (f) => percent(testOf(f, tests)?.report.in_sample.return_pct)],
    ["Retorno en validación", (f) => percent(testOf(f, tests)?.report.out_of_sample?.return_pct)],
  ];
  return (
    <section className="flex flex-col gap-4">
      <h2 className="text-xl font-bold">Comparación</h2>
      <Table
        caption="Comparación de estrategias"
        rows={rows}
        rowKey={([name]) => name}
        columns={[
          { key: "name", header: "Dato", rowHeader: true, cell: ([name]) => name },
          ...pair.map((s) => ({
            key: s.id,
            header: s.form.name,
            cell: ([, value]: (typeof rows)[number]) => value(s.form),
          })),
        ]}
      />
      <RiskNotice variant="results" />
    </section>
  );
}

export function Strategies() {
  const strategies = useStrategies();
  const tests = useTests();
  const plan = usePlan();
  const [chosen, setChosen] = useState<string[]>([]);
  const [deleting, setDeleting] = useState("");
  const [message, setMessage] = useState("");

  if (!strategies || !tests) return null;
  const pair = chosen.flatMap((id) => strategies.filter((s) => s.id === id));

  async function load(input: HTMLInputElement) {
    const file = input.files?.[0];
    // Permite volver a elegir el mismo archivo.
    input.value = "";
    if (!file) return;
    try {
      setMessage(`Importadas: ${importStrategies(await file.text())}.`);
    } catch (error) {
      setMessage((error as Error).message);
    }
  }

  return (
    <Screen eyebrow="El Astillero" title="Mis estrategias">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-bruma">
          {strategies.length} de {plan.limit("savedStrategies")} guardadas en este navegador
        </p>
        <div className="flex flex-wrap items-center gap-3">
          <label
            className={buttonClasses(
              "secondary",
              `${SMALL} focus-within:outline-2 outline-lampara`,
            )}
          >
            Importar JSON
            <input
              type="file"
              accept="application/json,.json"
              className="sr-only"
              onChange={(e) => void load(e.target)}
            />
          </label>
          <Button
            variant="secondary"
            className={SMALL}
            disabled={strategies.length === 0}
            onClick={() => download(exportStrategies(strategies))}
          >
            Exportar JSON
          </Button>
        </div>
      </div>
      {message && (
        <p role="status" className="rounded-notice border border-linea px-5 py-3 text-sm">
          {message}
        </p>
      )}

      {strategies.length === 0 ? (
        <Card>
          <p className="text-sm text-bruma">Todavía no has guardado estrategias.</p>
          <div>
            <Link href="/laboratorio/nueva" className={buttonClasses()}>
              Armar estrategia
            </Link>
          </div>
        </Card>
      ) : (
        <div className="grid gap-5 lg:grid-cols-2">
          {strategies.map((strategy) => (
            <Card key={strategy.id}>
              <h2 className="text-lg font-bold">{strategy.form.name}</h2>
              <p className="text-sm text-bruma">
                {strategy.form.symbol} · {strategy.form.timeframe} ·{" "}
                {DIRECTIONS[strategy.form.direction]}
              </p>
              {strategy.hypothesis && <p className="text-sm">{strategy.hypothesis}</p>}
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  className="size-4 accent-lampara"
                  checked={chosen.includes(strategy.id)}
                  disabled={!chosen.includes(strategy.id) && pair.length >= 2}
                  onChange={(e) =>
                    setChosen(
                      e.target.checked
                        ? [...pair.map((s) => s.id), strategy.id]
                        : chosen.filter((id) => id !== strategy.id),
                    )
                  }
                />
                Comparar
              </label>
              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                <Link
                  href={`/laboratorio/nueva?estrategia=${strategy.id}`}
                  className={buttonClasses("primary", SMALL)}
                >
                  Abrir
                </Link>
                <Button
                  variant="secondary"
                  className={SMALL}
                  onClick={() => duplicateStrategy(strategy)}
                >
                  Duplicar
                </Button>
                <Button
                  variant="secondary"
                  className={SMALL}
                  onClick={() => {
                    if (deleting === strategy.id) removeStrategy(strategy.id);
                    else setDeleting(strategy.id);
                  }}
                >
                  {deleting === strategy.id ? "Confirmar eliminación" : "Eliminar"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {pair.length === 2 && <Comparison pair={pair} tests={tests} />}
    </Screen>
  );
}
