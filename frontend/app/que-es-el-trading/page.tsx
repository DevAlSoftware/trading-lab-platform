import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { ComingSoon } from "@/components/layout/Screen";
import { buttonClasses } from "@/components/ui/Button";
import { RiskNotice } from "@/components/ui/RiskNotice";

export const metadata: Metadata = { title: "¿Qué es el trading?" };

export default function Page() {
  return (
    <PublicShell current="/que-es-el-trading">
      <main className="mx-auto flex w-full max-w-xl flex-col gap-7">
        <h1 className="text-4xl font-bold">¿Qué es el trading?</h1>
        <ComingSoon>
          Aquí va la explicación para empezar desde cero: qué es, sus riesgos y qué hace y qué no
          hace Faro.
        </ComingSoon>
        <Link href="/empezar" className={buttonClasses()}>
          Empezar en 1 minuto
        </Link>
        <RiskNotice />
      </main>
    </PublicShell>
  );
}
