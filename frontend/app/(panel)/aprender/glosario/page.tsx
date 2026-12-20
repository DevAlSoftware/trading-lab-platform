import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";

export const metadata: Metadata = { title: "Glosario" };

export default function Page() {
  return (
    <Screen eyebrow="El Puerto" title="Glosario">
      <ComingSoon>Aquí van los términos explicados sin jerga.</ComingSoon>
    </Screen>
  );
}
