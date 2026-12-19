"use client";

import Link from "next/link";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { Tag } from "@/components/ui/Tag";
import { useRequireSession } from "@/features/cuenta/useRequireSession";
import type { Course } from "@/lib/api/courses";
import type { PanelSummary } from "@/lib/api/panel";
import { useCompletedLessons } from "@/lib/api/progress";
import { signOut } from "@/lib/api/session";
import { useRunsToday } from "@/lib/api/usage";
import { PLACEHOLDERS } from "@/lib/brand";

const LINK =
  "mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-lampara hover:underline";

function greeting(hour: number) {
  if (hour >= 5 && hour < 12) return "Buenos días";
  if (hour >= 12 && hour < 19) return "Buenas tardes";
  return "Buenas noches";
}

export function Panel({ course, lastTest, limits, quote }: PanelSummary & { course: Course }) {
  const completed = useCompletedLessons();
  const session = useRequireSession();
  const runs = useRunsToday();

  // Sin sesión no se pinta nada: así la hora solo se lee en el navegador.
  if (!session) return null;

  const pending = course.lessons.findIndex((l) => !completed.includes(l.id));

  return (
    <main className="flex min-h-full flex-col gap-7 px-6 py-8 lg:px-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-linea pb-5">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5">
            <Eyebrow>Mi panel</Eyebrow>
            <Tag tone="lampara">Vista de ejemplo</Tag>
          </div>
          <h1 className="text-3xl font-bold lg:text-[36px]">
            {greeting(new Date().getHours())}, {session.name}
          </h1>
          <p className="text-base text-bruma">
            Mara dejó la lámpara encendida. Sigue donde lo dejaste.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link href="/rol" className={buttonClasses("secondary", "px-4 py-2 text-sm")}>
            Cambiar de camino
          </Link>
          <Button variant="secondary" className="px-4 py-2 text-sm" onClick={signOut}>
            Cerrar sesión
          </Button>
        </div>
      </header>

      {/* Fila superior: Progreso del curso + Uso del plan */}
      <section aria-label="Progreso principal" className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="flex flex-col justify-between gap-4 lg:col-span-8">
          <div className="flex flex-col gap-2">
            <Eyebrow>El Puerto · Continuar aprendizaje</Eyebrow>
            <h2 className="text-2xl font-bold">
              {pending === -1
                ? "Terminaste las lecciones disponibles"
                : `Lección ${pending + 1}: ${course.lessons[pending].title}`}
            </h2>
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between text-sm text-bruma">
              <span>Avance del módulo</span>
              <span className="font-medium text-espuma">
                {completed.length} de {course.totalLessons} lecciones
              </span>
            </div>
            <progress
              className="h-2.5 w-full appearance-none overflow-hidden rounded-full bg-noche [&::-moz-progress-bar]:bg-bahia [&::-webkit-progress-bar]:bg-noche [&::-webkit-progress-value]:bg-bahia"
              value={completed.length}
              max={course.totalLessons}
              aria-label="Avance del curso"
            />
          </div>

          <div className="pt-1">
            <Link href="/cursos" className={buttonClasses("primary", "inline-flex")}>
              Seguir aprendiendo
            </Link>
          </div>
        </Card>

        <Card className="flex flex-col justify-between gap-3 lg:col-span-4">
          <div className="flex flex-col gap-1">
            <Eyebrow>Tu plan Gratis</Eyebrow>
            <p className="mt-1 font-title text-4xl font-bold">
              {runs} <span className="text-lg font-normal text-bruma">de {PLACEHOLDERS.limit}</span>
            </p>
            <span className="text-sm text-bruma">pruebas usadas hoy en el Laboratorio</span>
          </div>
          <Link href="/planes" className={LINK}>
            Ver planes y límites →
          </Link>
        </Card>
      </section>

      {/* Fila inferior: Accesos rápidos a Astillero, Torre y consejo de Mara */}
      <section aria-label="Accesos rápidos" className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <Card className="flex flex-col gap-2">
          <Eyebrow>El Astillero · Última prueba</Eyebrow>
          <h2 className="text-xl font-bold">{lastTest.name}</h2>
          <p className="text-sm text-bruma">{lastTest.context}</p>
          <p className="text-sm text-coral">{lastTest.warning}</p>
          <Link href="/laboratorio" className={LINK}>
            Abrir en el Laboratorio →
          </Link>
        </Card>

        <Card className="flex flex-col gap-2">
          <Eyebrow>La Torre · Disciplina hoy</Eyebrow>
          <h2 className="text-xl font-bold">Límites de sesión</h2>
          <p className="text-sm text-bruma">
            Operaciones: {limits.trades} de {limits.maxTrades} permitidas
          </p>
          <p className="text-sm text-bruma">
            Pérdida máxima del día: {limits.maxDailyLossPct} % de la cuenta
          </p>
          <Link href="/disciplina" className={LINK}>
            Ir a La Torre →
          </Link>
        </Card>

        <Card className="flex flex-col justify-between gap-3 bg-marea/70">
          <Eyebrow>Mara dice</Eyebrow>
          <blockquote className="font-title text-lg leading-snug font-medium text-espuma">
            “{quote}”
          </blockquote>
          <span className="text-xs text-bruma">Consejo de bitácora</span>
        </Card>
      </section>

      <div className="mt-auto pt-2">
        <RiskNotice variant="panel" />
      </div>
    </main>
  );
}
