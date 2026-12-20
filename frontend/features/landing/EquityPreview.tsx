"use client";

import Link from "next/link";
import { useState } from "react";
import { cn } from "@/components/ui/cn";
import { Tag } from "@/components/ui/Tag";

interface Scenario {
  id: string;
  tab: string;
  title: string;
  tag: string;
  tagTone: "bahia" | "lampara" | "coral";
  points: string;
  benchmark: string;
  strokeClass: string;
  maraNote: string;
  stats: { label: string; value: string; risk?: boolean }[];
}

const SCENARIOS: Scenario[] = [
  {
    id: "ema",
    tab: "Oro · Cruce EMA",
    title: "Cruce de medias 20/50 · XAUUSD · H1",
    tag: "Muestra educativa",
    tagTone: "bahia",
    points:
      "0,150 40,142 80,148 120,128 160,134 200,110 240,118 280,92 320,98 360,70 400,78 440,52 480,44",
    benchmark:
      "0,150 40,150 80,152 120,144 160,148 200,140 240,146 280,138 320,142 360,134 400,138 440,126 480,128",
    strokeClass: "stroke-bahia",
    maraNote: "Curva estable tras descontar spread y comisión. Pasa el tramo de validación.",
    stats: [
      { label: "Operaciones", value: "131" },
      { label: "Factor ganancia", value: "1,35" },
      { label: "Caída máxima", value: "10,1 %", risk: true },
    ],
  },
  {
    id: "rsi",
    tab: "Nasdaq · RSI",
    title: "Rebote RSI 30/70 · NAS100 · M15",
    tag: "Posible sobreajuste",
    tagTone: "lampara",
    points:
      "0,150 40,132 80,114 120,96 160,82 200,66 240,54 280,68 320,88 360,104 400,118 440,132 480,142",
    benchmark:
      "0,150 40,144 80,140 120,132 160,128 200,122 240,118 280,114 320,108 360,104 400,98 440,94 480,88",
    strokeClass: "stroke-lampara",
    maraNote: "Mara avisa: rindió bien en prueba, pero cayó al enfrentarse a datos nuevos.",
    stats: [
      { label: "Operaciones", value: "248" },
      { label: "Factor ganancia", value: "0,94", risk: true },
      { label: "Caída máxima", value: "21,4 %", risk: true },
    ],
  },
  {
    id: "nostop",
    tab: "Sin Stop Loss",
    title: "Promedio a la baja sin stop · XAUUSD · H1",
    tag: "Riesgo extremo",
    tagTone: "coral",
    points:
      "0,150 40,138 80,126 120,114 160,102 200,90 240,78 280,68 320,58 360,64 400,115 440,165 480,182",
    benchmark:
      "0,150 40,148 80,146 120,142 160,140 200,138 240,136 280,132 320,130 360,128 400,126 440,122 480,120",
    strokeClass: "stroke-coral",
    maraNote: "Mara avisa: una sola mala racha sin límite de pérdida borra meses de ganancia.",
    stats: [
      { label: "Operaciones", value: "89" },
      { label: "Factor ganancia", value: "0,61", risk: true },
      { label: "Caída máxima", value: "68,5 %", risk: true },
    ],
  },
];

/** Simulador interactivo de muestra para la portada (datos fijos educativos). */
export function EquityPreview() {
  const [selectedId, setSelectedId] = useState<string>("ema");
  const current = SCENARIOS.find((s) => s.id === selectedId) ?? SCENARIOS[0];

  return (
    <div className="flex flex-col gap-4 rounded-[20px] border border-linea bg-marea/95 p-7 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-sm">
      {/* Selector de escenarios */}
      <div
        role="tablist"
        aria-label="Ejemplos de estrategias"
        className="flex flex-wrap gap-2 border-b border-linea pb-3.5"
      >
        {SCENARIOS.map((item) => {
          const active = item.id === current.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedId(item.id)}
              className={cn(
                "cursor-pointer rounded-control px-3.5 py-1.5 text-xs font-semibold transition-colors",
                active
                  ? "bg-lampara text-noche"
                  : "bg-noche/70 text-bruma hover:bg-noche hover:text-espuma",
              )}
            >
              {item.tab}
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="font-title text-base font-bold">{current.title}</span>
        <Tag tone={current.tagTone}>{current.tag}</Tag>
      </div>

      <svg
        viewBox="0 0 480 190"
        width="100%"
        height="190"
        role="img"
        aria-label={`Curva de capital: ${current.title}`}
      >
        <path d="M0 150 H480 M0 100 H480 M0 50 H480" className="stroke-linea" strokeWidth="1" />
        <polyline
          points={current.points}
          fill="none"
          className={cn(current.strokeClass, "transition-all duration-300")}
          strokeWidth="3.5"
          strokeLinejoin="round"
        />
        <polyline
          points={current.benchmark}
          fill="none"
          className="stroke-bruma/50"
          strokeWidth="2"
          strokeDasharray="5 5"
        />
      </svg>

      <dl className="grid grid-cols-3 gap-3">
        {current.stats.map((stat) => (
          <div key={stat.label} className="rounded-notice bg-noche px-3.5 py-3">
            <dt className="text-xs text-bruma">{stat.label}</dt>
            <dd className={`font-title text-[22px] font-bold ${stat.risk ? "text-coral" : ""}`}>
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-notice border border-linea/80 bg-noche/60 px-4 py-3 text-xs">
        <p className="text-bruma">{current.maraNote}</p>
        <Link href="/laboratorio" className="shrink-0 font-semibold text-lampara hover:underline">
          Probar mis reglas →
        </Link>
      </div>

      <p className="text-[12px] text-bruma/80">
        Datos sintéticos de demostración. Los resultados pasados no garantizan resultados futuros.
      </p>
    </div>
  );
}
