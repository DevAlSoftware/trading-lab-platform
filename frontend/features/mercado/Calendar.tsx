"use client";

import { Card, Eyebrow } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { LockNotice } from "@/features/planes/PlanGate";
import type { CalendarEvent } from "@/lib/api/calendar";
import { usePlan } from "@/lib/api/plan";
import { localDate, shiftDay } from "@/lib/dates";

const dayName = new Intl.DateTimeFormat("es-CO", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

export function EventList({ events }: { events: CalendarEvent[] }) {
  return (
    <ul className="flex flex-col gap-2">
      {events.map((e) => (
        <li key={e.title} className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-bruma">{e.time}</span>
          <span className="font-medium">{e.title}</span>
          <Tag tone={e.impact === "alto" ? "coral" : "neutral"}>Impacto {e.impact}</Tag>
          <span className="text-xs text-bruma">{e.markets.join(" · ")}</span>
        </li>
      ))}
    </ul>
  );
}

/** El plan básico ve el día de hoy; los demás, los próximos días. */
export function Calendar({ events }: { events: CalendarEvent[] }) {
  const full = usePlan().can("calendar") === "yes";
  const shown = full ? events : events.filter((e) => e.dayOffset === 0);
  const days = [...new Set(shown.map((e) => e.dayOffset))].sort((a, b) => a - b);

  return (
    <>
      <p className="rounded-notice border border-coral px-5 py-3 text-sm">
        <strong className="text-coral">Datos de ejemplo.</strong> Estos eventos y fechas no son
        reales: todavía no hay un proveedor de calendario conectado.
      </p>
      {!full && <LockNotice feature="calendar" />}
      {days.map((offset) => (
        <Card key={offset}>
          {/* La fecha depende del reloj de la persona. */}
          <Eyebrow>
            <span suppressHydrationWarning>
              {offset === 0
                ? "Hoy"
                : dayName.format(new Date(`${shiftDay(localDate(), offset)}T12:00`))}
            </span>
          </Eyebrow>
          <EventList events={shown.filter((e) => e.dayOffset === offset)} />
        </Card>
      ))}
      <Card>
        <h2 className="text-lg font-bold">Noticias</h2>
        <div>
          <Tag>Próximamente</Tag>
        </div>
      </Card>
    </>
  );
}
