import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";
import { PlanGate } from "@/features/planes/PlanGate";

export const metadata: Metadata = { title: "Plantillas de Excel" };

export default function Page() {
  return (
    <Screen eyebrow="El Puerto" title="Plantillas de Excel">
      <PlanGate feature="excelTemplates">
        <ComingSoon>Aquí vas a descargar las plantillas de Excel.</ComingSoon>
      </PlanGate>
    </Screen>
  );
}
