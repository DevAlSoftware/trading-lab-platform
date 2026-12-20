import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";

export const metadata: Metadata = { title: "Estrategias de ejemplo" };

export default function Page() {
  return (
    <Screen eyebrow="El Astillero" title="Estrategias de ejemplo">
      <ComingSoon>Aquí vas a encontrar estrategias de ejemplo para copiar y editar.</ComingSoon>
    </Screen>
  );
}
