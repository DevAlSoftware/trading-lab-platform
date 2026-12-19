"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";
import type { PanelSummary } from "@/lib/api/panel";
import type { WatchBoard } from "@/lib/api/watch";
import { WatchCard } from "./WatchCard";

export function WatchTower({
  board,
  limits,
}: {
  board: WatchBoard;
  limits: PanelSummary["limits"];
}) {
  const [watches, setWatches] = useState(board.watches);
  const [ignored, setIgnored] = useState<string[]>([]);
  const [noted, setNoted] = useState<string[]>([]);

  // Regla de La Torre: con el límite del día cumplido, no se muestran avisos.
  const limitReached = limits.trades >= limits.maxTrades;
  const alerts = board.alerts.filter(
    (alert) =>
      !ignored.includes(alert.id) && watches.some((w) => w.id === alert.watchId && w.active),
  );

  return (
    <main className="flex min-h-full flex-col gap-6 px-6 py-9 lg:px-10">
      <div className="flex flex-col gap-2">
        <Eyebrow>La Vigía</Eyebrow>
        <h1 className="text-[40px] leading-tight font-bold">Tus reglas de guardia</h1>
        <p className="max-w-[720px] text-[17px] leading-normal text-bruma">
          Guardás una estrategia, y Faro te avisa cuando se cumplen las reglas que vos escribiste.
          Nunca opera por vos: cada decisión es tuya.
        </p>
      </div>

      <p className="rounded-notice border border-lampara px-[18px] py-3.5 text-sm leading-normal">
        <strong className="text-lampara">Pantalla de diseño.</strong> Los avisos en vivo necesitan
        un proveedor de datos de mercado y revisión legal antes de abrirse al público. Por ahora
        esta zona funciona en <strong>modo práctica</strong>: repasa datos históricos como si fueran
        en vivo.
      </p>

      <div className="flex flex-wrap items-start gap-5">
        <section className="flex flex-[1_1_360px] flex-col gap-4">
          <h2 className="text-xl font-bold">Mis vigilias</h2>
          {watches.map((watch) => (
            <WatchCard
              key={watch.id}
              watch={watch}
              onToggle={() =>
                setWatches(
                  watches.map((w) => (w.id === watch.id ? { ...w, active: !w.active } : w)),
                )
              }
            />
          ))}
          <Link href="/laboratorio" className={buttonClasses("primary", "self-start")}>
            Nueva vigilia desde el Laboratorio
          </Link>
          <p className="text-[13px] text-bruma">
            Solo se pueden vigilar estrategias que ya probaste antes.
          </p>
        </section>

        <section className="flex flex-[1_1_360px] flex-col gap-4">
          <h2 className="text-xl font-bold">Avisos</h2>
          {limitReached ? (
            <Card accent="coral" className="p-[22px]">
              <p>Llegaste a tu límite de hoy: los avisos quedan en pausa hasta mañana.</p>
            </Card>
          ) : alerts.length === 0 ? (
            <p className="text-bruma">No hay avisos pendientes.</p>
          ) : (
            alerts.map((alert) => (
              <Card key={alert.id} accent="lampara" className="p-[22px]">
                <span className="text-[13px] text-lampara">{alert.when}</span>
                <h3 className="text-[19px] leading-snug font-bold">{alert.title}</h3>
                <p className="text-[15px] leading-normal text-bruma">{alert.detail}</p>
                <div className="flex flex-wrap gap-2.5">
                  <Button
                    disabled={noted.includes(alert.id)}
                    onClick={() => setNoted([...noted, alert.id])}
                  >
                    {noted.includes(alert.id) ? "Anotado ✓" : "Anotar en mi diario"}
                  </Button>
                  <Button variant="secondary" onClick={() => setIgnored([...ignored, alert.id])}>
                    Ignorar
                  </Button>
                </div>
                {noted.includes(alert.id) && (
                  <p role="status" className="text-[13px] text-bruma">
                    Es una simulación: el diario todavía no guarda nada.
                  </p>
                )}
              </Card>
            ))
          )}
          <Card className="gap-2 p-[22px]">
            <h3 className="text-[17px] font-bold text-bahia">La Torre te cuida</h3>
            <p className="text-[15px] leading-normal text-bruma">
              Hoy llevás {limits.trades} de {limits.maxTrades} operaciones permitidas por tus
              límites. Al llegar a {limits.maxTrades}, los avisos se pausan hasta mañana.
            </p>
          </Card>
        </section>
      </div>

      <div className="mt-auto">
        <RiskNotice variant="watch" />
      </div>
    </main>
  );
}
