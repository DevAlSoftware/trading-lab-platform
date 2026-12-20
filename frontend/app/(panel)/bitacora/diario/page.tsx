import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";

export const metadata: Metadata = { title: "Diario" };

export default function Page() {
  return (
    <Screen eyebrow="La Torre" title="Diario de operaciones">
      <ComingSoon>Aquí vas a anotar tus operaciones y cómo te sentiste.</ComingSoon>
    </Screen>
  );
}
