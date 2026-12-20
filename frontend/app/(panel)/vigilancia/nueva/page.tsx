import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";
import { PlanGate } from "@/features/planes/PlanGate";

export const metadata: Metadata = { title: "Nueva vigilia" };

export default function Page() {
  return (
    <Screen eyebrow="La Vigía" title="Nueva vigilia">
      <PlanGate feature="watch">
        <ComingSoon>Aquí vas a crear una vigilia desde una estrategia guardada.</ComingSoon>
      </PlanGate>
    </Screen>
  );
}
