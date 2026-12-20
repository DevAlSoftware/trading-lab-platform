import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";

export const metadata: Metadata = { title: "Mercados" };

export default function Page() {
  return (
    <Screen eyebrow="Catálogo" title="Mercados">
      <ComingSoon>Aquí vas a ver cada instrumento, su estado y sus costos de ejemplo.</ComingSoon>
    </Screen>
  );
}
