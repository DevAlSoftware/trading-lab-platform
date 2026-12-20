import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";
import { PlanGate } from "@/features/planes/PlanGate";

export const metadata: Metadata = { title: "Diario" };

export default function Page() {
  return (
    <Screen eyebrow="La Torre" title="Diario de operaciones">
      <PlanGate feature="journal">
        <ComingSoon>Aquí vas a anotar tus operaciones y cómo te sentiste.</ComingSoon>
      </PlanGate>
    </Screen>
  );
}
