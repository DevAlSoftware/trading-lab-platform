import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";

export const metadata: Metadata = { title: "Revisión semanal" };

export default function Page() {
  return (
    <Screen eyebrow="La Torre" title="Revisión semanal">
      <ComingSoon>Aquí vas a revisar tu semana.</ComingSoon>
    </Screen>
  );
}
