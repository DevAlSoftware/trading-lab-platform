import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";
import { PlanGate } from "@/features/planes/PlanGate";

export const metadata: Metadata = { title: "Revisión semanal" };

export default function Page() {
  return (
    <Screen eyebrow="La Torre" title="Revisión semanal">
      <PlanGate feature="journal">
        <ComingSoon>Aquí vas a revisar tu semana.</ComingSoon>
      </PlanGate>
    </Screen>
  );
}
