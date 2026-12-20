import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";

export const metadata: Metadata = { title: "Mi plan" };

export default function Page() {
  return (
    <Screen eyebrow="Tu cuenta" title="Mi plan">
      <ComingSoon>
        Aquí vas a ver tu plan, el uso del día y lo que se desbloquea al subir.
      </ComingSoon>
    </Screen>
  );
}
