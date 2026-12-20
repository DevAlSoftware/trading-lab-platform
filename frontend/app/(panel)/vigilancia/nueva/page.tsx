import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";

export const metadata: Metadata = { title: "Nueva vigilia" };

export default function Page() {
  return (
    <Screen eyebrow="La Vigía" title="Nueva vigilia">
      <ComingSoon>Aquí vas a crear una vigilia desde una estrategia guardada.</ComingSoon>
    </Screen>
  );
}
