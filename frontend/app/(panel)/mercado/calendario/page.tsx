import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";

export const metadata: Metadata = { title: "Calendario" };

export default function Page() {
  return (
    <Screen eyebrow="Hoy en el mercado" title="Calendario y noticias">
      <ComingSoon>Aquí van los eventos económicos de alto impacto.</ComingSoon>
    </Screen>
  );
}
