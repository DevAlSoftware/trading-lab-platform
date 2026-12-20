import type { Metadata } from "next";
import { ComingSoon, Screen } from "@/components/layout/Screen";

export const metadata: Metadata = { title: "Perfil" };

export default function Page() {
  return (
    <Screen eyebrow="Tu cuenta" title="Perfil">
      <ComingSoon>Aquí vas a ver y corregir tus datos.</ComingSoon>
    </Screen>
  );
}
