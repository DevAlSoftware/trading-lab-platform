import Link from "next/link";
import { IslandScene } from "@/components/brand/IslandScene";
import { Logo } from "@/components/brand/Logo";
import { buttonClasses } from "@/components/ui/Button";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { BRAND } from "@/lib/brand";

// Portada provisional: la landing del diseño es el paso 3 del brief.
export default function Page() {
  return (
    <main className="mx-auto flex max-w-[1220px] flex-col items-start gap-8 px-6 py-8">
      <Logo size="lg" />
      <h1 className="max-w-3xl text-4xl leading-tight font-bold tracking-tight md:text-6xl">
        {BRAND.tagline}
      </h1>
      <p className="text-bruma">Estamos construyendo la nueva versión.</p>
      <IslandScene className="h-72 w-full rounded-hero border border-linea md:h-[420px]" />
      {process.env.NODE_ENV !== "production" && (
        <Link href="/identidad" className={buttonClasses("secondary")}>
          Ver la guía de identidad
        </Link>
      )}
      <RiskNotice />
    </main>
  );
}
