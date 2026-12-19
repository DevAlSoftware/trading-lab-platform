import Link from "next/link";
import { PublicNav } from "@/components/layout/PublicNav";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { buttonClasses } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { BRAND, PLACEHOLDERS } from "@/lib/brand";
import { PATHS, STEPS } from "./content";
import { EquityPreview } from "./EquityPreview";

const CTA = "px-7 text-[17px]";
const SECTION_TITLE = "text-[40px] leading-tight font-bold";

export function Landing() {
  return (
    <div className="mx-auto flex max-w-[1180px] flex-col gap-24 px-6">
      <PublicNav />
      <main className="flex flex-col gap-24">
        <section className="flex flex-wrap items-center gap-12">
          <div className="flex flex-[1_1_440px] flex-col items-start gap-6">
            <span className="text-sm font-medium tracking-[0.12em] text-bahia uppercase">
              Educación en trading, sin humo
            </span>
            <h1 className="text-5xl leading-[1.05] font-bold tracking-tight lg:text-[64px]">
              {BRAND.tagline}
            </h1>
            <p className="text-xl leading-relaxed text-bruma">
              Aprende con Mara, arma tus reglas, pruébalas con datos históricos de oro y Nasdaq, y
              practica la disciplina que casi nadie enseña.
            </p>
            <div className="flex flex-wrap gap-3.5">
              <Link href="/entrar" className={buttonClasses("primary", CTA)}>
                Empezar gratis
              </Link>
              <Link href="/laboratorio" className={buttonClasses("secondary", CTA)}>
                Ver el laboratorio
              </Link>
            </div>
            <span className="text-sm text-bruma">
              Plan gratis: {PLACEHOLDERS.limit} pruebas al día. Sin tarjeta.
            </span>
          </div>
          <div className="flex-[1_1_440px]">
            <EquityPreview />
          </div>
        </section>

        <section className="flex flex-col gap-8">
          <h2 className={SECTION_TITLE}>Tres caminos, un mismo faro</h2>
          <div className="flex flex-wrap gap-5">
            {PATHS.map((path) => (
              <Card key={path.title} className="flex-[1_1_300px]">
                <Eyebrow>{path.eyebrow}</Eyebrow>
                <h3 className="text-[28px] font-bold">{path.title}</h3>
                <p className="leading-relaxed text-bruma">{path.text}</p>
              </Card>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-8">
          <h2 className={SECTION_TITLE}>Cómo funciona</h2>
          <ol className="flex flex-wrap gap-8">
            {STEPS.map((step, index) => (
              <li key={step.title} className="flex flex-[1_1_260px] flex-col gap-2.5">
                <span aria-hidden="true" className="font-title text-[44px] font-bold text-lampara">
                  {index + 1}
                </span>
                <h3 className="text-[22px] font-bold">{step.title}</h3>
                <p className="leading-relaxed text-bruma">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <figure className="flex flex-col gap-3 rounded-[20px] border border-linea bg-marea p-10">
          <figcaption>
            <Eyebrow>Mara, tu farera</Eyebrow>
          </figcaption>
          <blockquote className="max-w-[820px] font-title text-3xl leading-snug font-medium">
            “No te prometo tesoros. Te enseño a leer el mar, a probar tu barco y a respetar la
            tormenta.”
          </blockquote>
        </figure>

        <section className="flex flex-col items-start gap-4">
          <h2 className={SECTION_TITLE}>Entra al Puerto</h2>
          <Link href="/entrar" className={buttonClasses("primary", CTA)}>
            Empezar gratis
          </Link>
        </section>

      </main>
      <SiteFooter />
    </div>
  );
}
