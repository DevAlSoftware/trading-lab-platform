import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";

export const metadata: Metadata = { title: "Plantillas de Excel" };

export default function Page() {
  return (
    <Screen eyebrow="El Puerto" title="Plantillas de Excel">
      <ComingSoon>Aquí vas a descargar las plantillas de Excel.</ComingSoon>
    </Screen>
  );
}
