import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";
import { PlanGate } from "@/features/planes/PlanGate";

export const metadata: Metadata = { title: "Calendario" };

export default function Page() {
  return (
    <Screen eyebrow="Hoy en el mercado" title="Calendario y noticias">
      <PlanGate feature="calendar">
        <ComingSoon>Aquí van los eventos económicos de alto impacto.</ComingSoon>
      </PlanGate>
    </Screen>
  );
}
