import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";

export const metadata: Metadata = { title: "Mis estrategias" };

export default function Page() {
  return (
    <Screen eyebrow="El Astillero" title="Mis estrategias">
      <ComingSoon>
        Aquí vas a guardar, duplicar, comparar, importar y exportar tus estrategias.
      </ComingSoon>
    </Screen>
  );
}
