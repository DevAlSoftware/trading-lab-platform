"use client";

import Link from "next/link";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { Tag } from "@/components/ui/Tag";
import { StreakText } from "@/features/bitacora/Today";
import { EventList } from "@/features/mercado/Calendar";
import { useRequireSession } from "@/features/cuenta/useRequireSession";
import type { Course } from "@/lib/api/courses";
import type { PanelSummary } from "@/lib/api/panel";
import { useCompletedLessons } from "@/lib/api/progress";
import type { CalendarEvent } from "@/lib/api/calendar";
import { dayStatus, useDiscipline } from "@/lib/api/discipline";
import { useTests } from "@/lib/api/library";
import { usePlan } from "@/lib/api/plan";
import { signOut } from "@/lib/api/session";
import { useRunsToday } from "@/lib/api/usage";
import { findRole } from "@/lib/roles";

const LINK =
  "mt-auto inline-flex items-center gap-1 pt-2 text-sm font-semibold text-lampara hover:underline";

function greeting(hour: number) {
  if (hour >= 5 && hour < 12) return "Buenos días";
  if (hour >= 12 && hour < 19) return "Buenas tardes";
  return "Buenas noches";
}

export function Panel({
  courses,
  events,
  quote,
}: PanelSummary & { courses: Course[]; events: CalendarEvent[] }) {
  const completed = useCompletedLessons();
  const session = useRequireSession();
  const runs = useRunsToday();
  const lastTest = useTests()?.[0];
  const data = useDiscipline();
  const plan = usePlan();

  // Sin sesión no se pinta nada: así la hora solo se lee en el navegador.
  if (!session || !data) return null;
  const today = dayStatus(data);
  const { limits } = data;

  const role = findRole(session.role);
  const course = courses.find((c) => c.id === role?.courseId) ?? courses[0];
  const pending = course.lessons.findIndex((l) => !completed.includes(l.id));
  const done = course.lessons.filter((l) => completed.includes(l.id)).length;

  // Las tres zonas; la del perfil va destacada arriba y las otras dos abajo.
  const zones = [
    {
      id: "explorador",
      eyebrow: "El Puerto · Continuar aprendizaje",
      title:
        pending === -1
          ? `Terminaste las lecciones de ${course.title}`
          : `Lección ${pending + 1}: ${course.lessons[pending].title}`,
      body: (
        <div className="flex flex-col gap-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-bruma">
            <span>{course.title}</span>
            <span className="font-medium text-espuma">
              {done} de {course.lessons.length} lecciones
            </span>
          </div>
          <progress
            className="h-2.5 w-full appearance-none overflow-hidden rounded-full bg-noche [&::-moz-progress-bar]:bg-bahia [&::-webkit-progress-bar]:bg-noche [&::-webkit-progress-value]:bg-bahia"
            value={done}
            max={course.lessons.length}
            aria-label="Avance del curso"
          />
        </div>
      ),
      href: "/aprender",
      cta: "Seguir aprendiendo",
      link: "Ir a El Puerto →",
    },
    {
      id: "estratega",
      eyebrow: "El Astillero · Última prueba",
      title: lastTest?.form.name ?? "Todavía no has probado nada",
      body: lastTest ? (
        <div className="flex flex-col gap-1">
          <p className="text-sm text-bruma">
            {lastTest.form.symbol} · {lastTest.form.timeframe}
            {lastTest.report.data_source === "synthetic" && " · datos sintéticos"}
          </p>
          {lastTest.report.warnings
            .filter((warning) => warning.includes("sobreajuste"))
            .map((warning) => (
              <p key={warning} className="text-sm text-coral">
                {warning}
              </p>
            ))}
        </div>
      ) : (
        <p className="text-sm text-bruma">Arma tus reglas y pruébalas en el Astillero.</p>
      ),
      href: "/laboratorio",
      cta: "Abrir el Laboratorio",
      link: "Abrir en el Laboratorio →",
    },
    {
      id: "disciplinado",
      eyebrow: "La Torre · Disciplina hoy",
      title: "Límites de sesión",
      body: (
        <div className="flex flex-col gap-1">
          <p className="text-sm text-bruma">
            Operaciones: {today.trades} de {limits.maxTrades} permitidas
          </p>
          <p className="text-sm text-bruma">
            Pérdida máxima del día: {limits.maxDailyLossPct} % de la cuenta
          </p>
        </div>
      ),
      href: "/bitacora",
      cta: "Ir a La Torre",
      link: "Ir a La Torre →",
    },
  ];
  // Sin perfil elegido se empieza por El Puerto.
  const main = zones.find((z) => z.id === role?.id) ?? zones[0];

  return (
    <main className="flex min-h-full flex-col gap-7 px-6 py-8 lg:px-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-linea pb-5">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5">
            <Eyebrow>Hoy en la isla</Eyebrow>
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
          <Link href="/empezar/camino" className={buttonClasses("secondary", "px-4 py-2 text-sm")}>
            Cambiar de camino
          </Link>
          <Button variant="secondary" className="px-4 py-2 text-sm" onClick={signOut}>
            Cerrar sesión
          </Button>
        </div>
      </header>

      {/* Fila superior: Progreso del curso + Uso del plan */}
      <section aria-label="Progreso principal" className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card accent="lampara" className="flex flex-col justify-between gap-4 lg:col-span-8">
          <div className="flex flex-col gap-2">
            <span className="text-sm font-semibold text-lampara">
              Tu siguiente paso recomendado
            </span>
            <Eyebrow>{main.eyebrow}</Eyebrow>
            <h2 className="text-2xl font-bold">{main.title}</h2>
          </div>

          {main.body}

          <div className="pt-1">
            <Link href={main.href} className={buttonClasses("primary", "inline-flex")}>
              {main.cta}
            </Link>
          </div>
        </Card>

        <Card className="flex flex-col justify-between gap-3 lg:col-span-4">
          <div className="flex flex-col gap-1">
            <Eyebrow>Tu plan {plan.name}</Eyebrow>
            <p className="mt-1 font-title text-4xl font-bold">
              {runs}{" "}
              <span className="text-lg font-normal text-bruma">de {plan.limit("testsPerDay")}</span>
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
        {zones
          .filter((zone) => zone !== main)
          .map((zone) => (
            <Card key={zone.id} className="flex flex-col gap-2">
              <Eyebrow>{zone.eyebrow}</Eyebrow>
              <h2 className="text-xl font-bold">{zone.title}</h2>
              {zone.body}
              <Link href={zone.href} className={LINK}>
                {zone.link}
              </Link>
            </Card>
          ))}

        <Card className="flex flex-col justify-between gap-3 bg-marea/70">
          <Eyebrow>Mara dice</Eyebrow>
          <blockquote className="font-title text-lg leading-snug font-medium text-espuma">
            “{quote}”
          </blockquote>
          <span className="text-xs text-bruma">Consejo de bitácora</span>
        </Card>
      </section>

      <section aria-label="Hoy" className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <Card className="lg:col-span-4">
          <Eyebrow>Racha de disciplina</Eyebrow>
          <StreakText data={data} />
          <Link href="/bitacora" className={LINK}>
            Hacer el check-in →
          </Link>
        </Card>
        <Card className="lg:col-span-8">
          <Eyebrow>Hoy en el mercado · datos de ejemplo</Eyebrow>
          <EventList events={events.filter((e) => e.dayOffset === 0 && e.impact === "alto")} />
          <Link href="/mercado/calendario" className={LINK}>
            Ver calendario →
          </Link>
        </Card>
      </section>

      <div className="mt-auto pt-2">
        <RiskNotice variant="panel" />
      </div>
    </main>
  );
}
