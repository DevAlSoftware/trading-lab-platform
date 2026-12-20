"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Screen } from "@/components/layout/Screen";
import { Card } from "@/components/ui/Card";
import { LockIcon } from "@/components/ui/LockIcon";
import { Tag } from "@/components/ui/Tag";
import { getInstruments, type Instrument } from "@/lib/api";
import { usePlan } from "@/lib/api/plan";
import { formatNumber } from "@/lib/format";
import { EXAMPLE_INSTRUMENTS } from "@/lib/mocks/backtest";
import { unlockingPlan } from "@/lib/plans";

export function Markets() {
  const [instruments, setInstruments] = useState<Instrument[]>(EXAMPLE_INSTRUMENTS);
  const [offline, setOffline] = useState(false);
  const hasNasdaq = usePlan().can("nasdaq") === "yes";

  useEffect(() => {
    getInstruments()
      .then(setInstruments)
      .catch(() => setOffline(true));
  }, []);

  return (
    <Screen eyebrow="Catálogo" title="Mercados">
      {offline && (
        <p className="rounded-notice border border-coral px-5 py-3 text-sm">
          <strong className="text-coral">Datos de ejemplo.</strong> No pudimos conectar con el
          motor.
        </p>
      )}
      <div className="grid gap-5 lg:grid-cols-3">
        {instruments.map((i) => (
          <Card key={i.symbol}>
            <h2 className="text-lg font-bold">{i.name}</h2>
            <div className="flex flex-wrap items-center gap-2">
              <Tag>{i.symbol}</Tag>
              <Tag tone="bahia">Activo</Tag>
            </div>
            <dl className="grid grid-cols-2 gap-1 text-sm">
              <dt className="text-bruma">Spread (de ejemplo)</dt>
              <dd className="text-right">{formatNumber(i.spread)}</dd>
              <dt className="text-bruma">Deslizamiento (de ejemplo)</dt>
              <dd className="text-right">{formatNumber(i.slippage)}</dd>
              <dt className="text-bruma">Comisión (de ejemplo)</dt>
              <dd className="text-right">{formatNumber(i.commission_per_lot)}</dd>
            </dl>
            {i.symbol === "NAS100" && !hasNasdaq && (
              <Link
                href="/planes"
                className="flex items-center gap-2 text-sm font-semibold text-lampara hover:underline"
              >
                <LockIcon />
                Disponible en {unlockingPlan("nasdaq")?.name}
              </Link>
            )}
          </Card>
        ))}
        <Card>
          <h2 className="text-lg font-bold">Más mercados</h2>
          <div>
            <Tag>Próximamente</Tag>
          </div>
          <p className="text-sm text-bruma">
            La lista está por definir. Se activan cuando tengan datos y costos calibrados.
          </p>
        </Card>
      </div>
    </Screen>
  );
}
