import type { Metadata } from "next";
import { Screen } from "@/components/layout/Screen";
import { Calendar } from "@/features/mercado/Calendar";
import { getCalendar } from "@/lib/api/calendar";

export const metadata: Metadata = { title: "Calendario" };

export default async function Page() {
  return (
    <Screen eyebrow="Hoy en el mercado" title="Calendario y noticias">
      <Calendar events={await getCalendar()} />
    </Screen>
  );
}
