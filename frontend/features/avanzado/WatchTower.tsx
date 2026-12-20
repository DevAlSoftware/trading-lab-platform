"use client";

import Link from "next/link";
import { useState } from "react";
import { addEntry, dayStatus, useDiscipline } from "@/lib/api/discipline";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { toggleWatch, useWatchBoard } from "@/lib/api/watch";
import { Tag } from "@/components/ui/Tag";
import { WatchCard } from "./WatchCard";

export function WatchTower() {
  const board = useWatchBoard();
  const data = useDiscipline();
  const [ignored, setIgnored] = useState<string[]>([]);
  const [noted, setNoted] = useState<string[]>([]);

  if (!data) return null;
  const { watches } = board;
  const { limits } = data;
  const today = dayStatus(data);
  // Regla de La Torre: con el límite del día cumplido, no se muestran avisos.
  const limitReached = today.reached;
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
          Guardas una estrategia, y Faro te avisa cuando se cumplen las reglas que tú escribiste.
          Nunca opera por ti: cada decisión es tuya.
        </p>
      </div>

      <p className="rounded-notice border border-lampara px-[18px] py-3.5 text-sm leading-normal">
        <strong className="text-lampara">Pantalla de diseño.</strong> Los avisos en vivo necesitan
        un proveedor de datos de mercado y revisión legal antes de abrirse al público. Por ahora
        esta zona funciona en <strong>modo práctica</strong>: los avisos que ves son de ejemplo y no
        salen de datos de mercado.
      </p>

      <div className="flex flex-wrap items-start gap-5">
        <section className="flex flex-[1_1_360px] flex-col gap-4">
          <h2 className="text-xl font-bold">Mis vigilias</h2>
          {watches.map((watch) => (
            <WatchCard key={watch.id} watch={watch} onToggle={() => toggleWatch(watch.id)} />
          ))}
          <Link href="/vigilancia/nueva" className={buttonClasses("primary", "self-start")}>
            Nueva vigilia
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
                    onClick={() => {
                      addEntry({
                        kind: "note",
                        market: watches.find((w) => w.id === alert.watchId)?.name ?? "",
                        resultPct: 0,
                        followedPlan: true,
                        text: alert.title,
                      });
                      setNoted([...noted, alert.id]);
                    }}
                  >
                    {noted.includes(alert.id) ? "Anotado ✓" : "Anotar en mi diario"}
                  </Button>
                  <Button variant="secondary" onClick={() => setIgnored([...ignored, alert.id])}>
                    Ignorar
                  </Button>
                </div>
                {noted.includes(alert.id) && (
                  <p role="status" className="text-[13px] text-bruma">
                    Quedó como nota en tu diario. No cuenta como operación.
                  </p>
                )}
              </Card>
            ))
          )}
          <Card className="gap-2 p-[22px]">
            <h3 className="text-[17px] font-bold text-bahia">La Torre te cuida</h3>
            <p className="text-[15px] leading-normal text-bruma">
              Hoy llevas {today.trades} de {limits.maxTrades} operaciones y {today.lossPct} % de
              pérdida de {limits.maxDailyLossPct} %. Al llegar a un límite, los avisos se pausan
              hasta mañana.
            </p>
          </Card>
        </section>
      </div>

      <Card className="gap-2 p-[22px]">
        <h2 className="text-lg font-bold">Vigilancia en vivo y conexión con MT5</h2>
        <div>
          <Tag>Próximamente</Tag>
        </div>
        <p className="text-sm text-bruma">
          Mira también el{" "}
          <Link href="/mercado/calendario" className="font-semibold text-lampara hover:underline">
            calendario económico
          </Link>
          .
        </p>
      </Card>

      <div className="mt-auto">
        <RiskNotice variant="watch" />
      </div>
    </main>
  );
}
