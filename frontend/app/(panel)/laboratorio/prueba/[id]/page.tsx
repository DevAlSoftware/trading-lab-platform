import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";
import { RiskNotice } from "@/components/ui/RiskNotice";

export const metadata: Metadata = { title: "Resultado" };

export default function Page() {
  return (
    <Screen eyebrow="El Astillero" title="Resultado de la prueba">
      <ComingSoon>
        Aquí vas a ver una prueba guardada: prueba, validación y aviso de sobreajuste.
      </ComingSoon>
      <RiskNotice variant="results" />
    </Screen>
  );
}
