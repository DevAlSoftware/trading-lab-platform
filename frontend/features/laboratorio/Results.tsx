"use client";

import { useState } from "react";
import { Card } from "@/components/ui/Card";
import { cn } from "@/components/ui/cn";
import { RiskNotice } from "@/components/ui/RiskNotice";
import type { BacktestReport } from "@/lib/api";
import { formatNumber } from "@/lib/format";
import { AllMetrics } from "./AllMetrics";
import { EquityChart } from "./EquityChart";
import { SegmentCard } from "./SegmentCard";
import { TradesTable } from "./TradesTable";

const NOTICE = "rounded-notice border border-coral px-[18px] py-3.5 text-sm leading-normal";

type TabId = "resumen" | "metricas" | "operaciones";

function DataNotice({ source }: { source: string }) {
  if (source === "example") {
    return (
      <p className={NOTICE}>
        <strong className="text-coral">Datos de ejemplo.</strong> No pudimos conectar con el motor:
        estos resultados son fijos y no corresponden a tu estrategia.
      </p>
    );
  }
  if (source !== "synthetic") return null;
  return (
    <p className={NOTICE}>
      <strong className="text-coral">Datos sintéticos.</strong> Sirven para probar la plataforma, no
      para evaluar estrategias reales. Los resultados de abajo son de ejemplo.
    </p>
  );
}

export function Results({ report }: { report: BacktestReport }) {
  const [tab, setTab] = useState<TabId>("resumen");

  const { in_sample, out_of_sample, trades } = report;
  const splitTime = trades.find((t) => t.segment === "out_of_sample")?.entry_time;
  const total = in_sample.trades + (out_of_sample?.trades ?? 0);
  const overfit = report.warnings.filter((w) => w.includes("sobreajuste"));
  // El de datos sintéticos ya se muestra arriba.
  const others = report.warnings.filter(
    (w) => !overfit.includes(w) && !w.startsWith("Datos sintéticos"),
  );

  const tabs: { id: TabId; label: string }[] = [
    { id: "resumen", label: "Resumen y curva" },
    { id: "metricas", label: "Métricas detalladas" },
    { id: "operaciones", label: `Operaciones (${total})` },
  ];

  return (
    <div className="flex flex-col gap-5">
      <DataNotice source={report.data_source} />
      {others.map((warning) => (
        <p key={warning} className={NOTICE}>
          {warning}
        </p>
      ))}

      {/* Barra de pestañas */}
      <div
        role="tablist"
        aria-label="Vistas de resultados"
        className="flex flex-wrap gap-2 border-b border-linea pb-3"
      >
        {tabs.map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={cn(
                "rounded-control px-4 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-lampara font-semibold text-noche"
                  : "bg-marea/60 text-bruma hover:bg-marea hover:text-espuma",
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {tab === "resumen" && (
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap gap-5">
            <SegmentCard title="Tramo de prueba" metrics={in_sample} />
            {out_of_sample && (
              <SegmentCard title="Tramo de validación" metrics={out_of_sample} validation />
            )}
          </div>

          <Card className="p-[22px]">
            <h3 className="text-[17px] font-bold">Curva de capital</h3>
            <EquityChart points={report.equity_curve} splitTime={splitTime} />
            {report.data_source !== "example" && (
              <p className="text-[13px] text-bruma">
                Comprar y mantener en el mismo periodo:{" "}
                {formatNumber(report.buy_and_hold_return_pct)} %.
              </p>
            )}
          </Card>

          {overfit.map((warning) => (
            <Card key={warning} accent="coral" className="px-[22px] py-[18px] text-[15px]">
              <p>
                <strong className="text-coral">Mara avisa:</strong> {warning}
              </p>
            </Card>
          ))}
        </div>
      )}

      {tab === "metricas" && <AllMetrics sample={in_sample} validation={out_of_sample} />}

      {tab === "operaciones" && (
        <Card className="p-[22px]">
          <h3 className="mb-3 text-[17px] font-bold">Historial de operaciones</h3>
          <TradesTable trades={trades} total={total} />
        </Card>
      )}

      <div className="sticky bottom-0 bg-noche py-2">
        <RiskNotice variant="results" text={report.disclaimer} />
      </div>
    </div>
  );
}
