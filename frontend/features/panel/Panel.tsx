"use client";

import Link from "next/link";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { Tag } from "@/components/ui/Tag";
import { useRequireSession } from "@/features/cuenta/useRequireSession";
import type { PanelSummary } from "@/lib/api/panel";
import { signOut } from "@/lib/api/session";
import { useRunsToday } from "@/lib/api/usage";
import { PLACEHOLDERS } from "@/lib/brand";

const LINK = "font-semibold text-lampara";

function greeting(hour: number) {
  if (hour >= 5 && hour < 12) return "Buenos días";
  if (hour >= 12 && hour < 19) return "Buenas tardes";
  return "Buenas noches";
}

export function Panel({ lesson, lastTest, limits, quote }: PanelSummary) {
  const session = useRequireSession();
  const runs = useRunsToday();
  // Sin sesión no se pinta nada: así la hora solo se lee en el navegador.
  if (!session) return null;

  return (
    <main className="flex min-h-full flex-col gap-7 px-6 py-9 lg:px-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-[40px] leading-tight font-bold">
            {greeting(new Date().getHours())}, {session.name}
          </h1>
          <p className="text-[17px] text-bruma">
            Mara dejó la lámpara encendida. Seguí donde lo dejaste.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Tag tone="lampara">Vista de ejemplo</Tag>
          <Link href="/rol" className={buttonClasses("secondary", "py-2")}>
            Cambiar de camino
          </Link>
          <Button variant="secondary" className="py-2" onClick={signOut}>
            Cerrar sesión
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-5">
        <Card className="flex-[2_1_380px]">
          <Eyebrow>El Puerto · Continuar</Eyebrow>
          <h2 className="text-[26px] font-bold">{lesson.title}</h2>
          <progress
            className="h-2.5 w-full appearance-none overflow-hidden rounded-full bg-noche [&::-moz-progress-bar]:bg-bahia [&::-webkit-progress-bar]:bg-noche [&::-webkit-progress-value]:bg-bahia"
            value={lesson.done}
            max={lesson.total}
            aria-label="Avance del curso"
          />
          <span className="text-sm text-bruma">
            {lesson.done} de {lesson.total} lecciones
          </span>
          <Link href="/cursos" className={buttonClasses("primary", "self-start")}>
            Seguir aprendiendo
          </Link>
        </Card>
        <Card className="flex-[1_1_260px]">
          <Eyebrow>Tu plan Gratis</Eyebrow>
          <p className="font-title text-[40px] font-bold">
            {runs} <span className="text-xl text-bruma">de {PLACEHOLDERS.limit}</span>
          </p>
          <span className="text-sm text-bruma">pruebas usadas hoy en el Laboratorio</span>
          <Link href="/planes" className={LINK}>
            Ver planes →
          </Link>
        </Card>
      </div>

      <div className="flex flex-wrap gap-5">
        <Card className="flex-[1_1_300px]">
          <Eyebrow>El Astillero · Última prueba</Eyebrow>
          <h2 className="text-[22px] font-bold">{lastTest.name}</h2>
          <span className="text-[15px] text-bruma">{lastTest.context}</span>
          <span className="text-[15px] text-coral">{lastTest.warning}</span>
          <Link href="/laboratorio" className={LINK}>
            Abrir en el Laboratorio →
          </Link>
        </Card>
        <Card className="flex-[1_1_300px]">
          <Eyebrow>La Torre · Hoy</Eyebrow>
          <h2 className="text-[22px] font-bold">Límites que te pusiste</h2>
          <span className="text-[15px] text-bruma">
            Operaciones: {limits.trades} de {limits.maxTrades} permitidas
          </span>
          <span className="text-[15px] text-bruma">
            Pérdida máxima del día: {limits.maxDailyLossPct} % de la cuenta
          </span>
          <span className="text-sm text-bruma">Diario de operaciones: próximamente</span>
        </Card>
        <Card className="flex-[1_1_300px]">
          <Eyebrow>Mara dice</Eyebrow>
          <blockquote className="font-title text-xl leading-snug font-medium">“{quote}”</blockquote>
        </Card>
      </div>

      <div className="mt-auto">
        <RiskNotice variant="panel" />
      </div>
    </main>
  );
}
