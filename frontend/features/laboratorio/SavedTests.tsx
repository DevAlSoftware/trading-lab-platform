"use client";

import Link from "next/link";
import { Screen } from "@/components/layout/Screen";
import { Card, Eyebrow } from "@/components/ui/Card";
import { KEPT_TESTS, useTests } from "@/lib/api/library";
import { formatDate } from "@/lib/format";
import { Results } from "./Results";
import { groupText } from "./summary";

const LINK = "text-sm font-semibold text-lampara hover:underline";

export function RecentTests() {
  const tests = useTests();
  return (
    <Card>
      <Eyebrow>Últimas pruebas</Eyebrow>
      {tests?.length === 0 && (
        <p className="text-sm text-bruma">Todavía no hay pruebas guardadas.</p>
      )}
      <ul className="flex flex-col gap-2">
        {tests?.map((test) => (
          <li key={test.id} className="flex flex-wrap justify-between gap-2">
            <Link href={`/laboratorio/prueba/${test.id}`} className={LINK}>
              {test.form.name}
            </Link>
            <span className="text-sm text-bruma">
              {test.form.symbol} · {test.form.timeframe} · {formatDate(test.savedAt)}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-[13px] text-bruma">Este navegador guarda las últimas {KEPT_TESTS}.</p>
    </Card>
  );
}

export function SavedResult({ id }: { id: string }) {
  const tests = useTests();
  if (!tests) return null;
  const test = tests.find((t) => t.id === id);

  if (!test) {
    return (
      <Screen eyebrow="El Astillero" title="Prueba no encontrada">
        <Card>
          <p className="text-sm text-bruma">
            Las pruebas se guardan en el navegador donde las hiciste, y solo las últimas{" "}
            {KEPT_TESTS}.
          </p>
          <Link href="/laboratorio" className={LINK}>
            Volver al Laboratorio
          </Link>
        </Card>
      </Screen>
    );
  }

  return (
    <Screen eyebrow={`El Astillero · ${formatDate(test.savedAt)}`} title={test.form.name}>
      <Card>
        <Eyebrow>Lo que esperabas</Eyebrow>
        <p>{test.hypothesis || "No anotaste una hipótesis."}</p>
        <p className="text-sm text-bruma">
          {test.form.symbol} · {test.form.timeframe} · Riesgo {test.form.riskPct} %
          {test.form.direction !== "short" &&
            ` · Entrada (largo): ${groupText(test.form.groups.entry_long)}`}
          {test.form.direction !== "long" &&
            ` · Entrada (corto): ${groupText(test.form.groups.entry_short)}`}
        </p>
      </Card>
      <Results report={test.report} />
    </Screen>
  );
}
