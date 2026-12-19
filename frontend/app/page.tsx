import Link from "next/link";
import { Lighthouse } from "@/components/layout/Logo";
import { buttonClasses } from "@/components/ui/Button";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { BRAND } from "@/lib/brand";

// Portada provisional: la landing completa es el paso 2 del brief.
export default function Home() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-start gap-6 px-6 py-24">
      <Lighthouse size={56} />
      <h1 className="text-5xl leading-tight font-bold">{BRAND.tagline}</h1>
      <p className="text-lg text-bruma">{BRAND.full}: la portada está en construcción.</p>
      <Link href="/laboratorio" className={buttonClasses()}>
        Ver el laboratorio
      </Link>
      <RiskNotice />
    </main>
  );
}
