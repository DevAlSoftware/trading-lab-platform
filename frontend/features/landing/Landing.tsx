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
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">
      {/* Barra superior pegada de borde a borde como TradingView */}
      <div className="sticky top-0 z-30 w-full border-b border-linea/50 bg-[#060f19]/85 backdrop-blur-md">
        <div className="w-full px-6 lg:px-14">
          <PublicNav />
        </div>
      </div>

      <main className="flex flex-col gap-28">
        {/* Hero a pantalla completa con cielo profundo, horizonte curvo y haz del faro */}
        <section className="relative flex min-h-[88vh] w-full flex-col justify-center overflow-hidden border-b border-linea/60 bg-gradient-to-b from-[#050d17] via-noche to-noche py-16">
          {/* Atmósfera de fondo de borde a borde */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            {/* Puntos de luz sutiles en el cielo */}
            <div
              className="absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 25%, rgba(244,241,234,0.35) 1px, transparent 1px), radial-gradient(circle at 75% 18%, rgba(60,193,184,0.45) 1.5px, transparent 1.5px), radial-gradient(circle at 42% 14%, rgba(245,181,68,0.4) 1px, transparent 1px), radial-gradient(circle at 85% 38%, rgba(244,241,234,0.25) 1px, transparent 1px)",
                backgroundSize: "480px 320px",
              }}
            />

            {/* Haz de luz girando desde el horizonte */}
            <div
              className="animate-beacon absolute bottom-[60px] left-1/2 h-[680px] w-[1600px] origin-bottom blur-2xl"
              style={{
                background:
                  "conic-gradient(from 335deg at 50% 100%, transparent 0deg, rgba(245, 181, 68, 0.22) 22deg, rgba(60, 193, 184, 0.16) 42deg, transparent 62deg)",
              }}
            />

            {/* Destello intenso de la lámpara sobre el arco del horizonte */}
            <div
              className="animate-lamp absolute bottom-[-70px] left-1/2 h-[300px] w-[720px] rounded-full blur-2xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(245, 181, 68, 0.45) 0%, rgba(60, 193, 184, 0.22) 45%, transparent 72%)",
              }}
            />

            {/* Arco del horizonte curvo con brillo en el borde */}
            <div className="absolute inset-x-[-18%] bottom-[-350px] h-[450px] rounded-[100%] border-t-2 border-lampara/60 bg-gradient-to-b from-[#16334d] via-marea to-noche shadow-[0_-25px_120px_rgba(60,193,184,0.28)]" />
          </div>

          <div className="relative z-10 mx-auto grid w-full max-w-[1520px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:px-14">
            <div className="flex flex-col items-start gap-6 lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-linea bg-marea/80 px-3.5 py-1 text-xs font-semibold tracking-[0.12em] text-bahia uppercase">
                <span className="size-2 animate-pulse rounded-full bg-lampara" />
                Educación en trading, sin humo
              </span>
              <h1 className="text-5xl leading-[1.04] font-bold tracking-tight lg:text-[66px]">
                {BRAND.tagline}
              </h1>
              <p className="max-w-xl text-xl leading-relaxed text-bruma">
                Aprende con Mara, arma tus reglas, pruébalas con datos históricos de oro y Nasdaq, y
                practica la disciplina que casi nadie enseña.
              </p>
              <div className="flex flex-wrap gap-3.5 pt-1">
                <Link href="/empezar" className={buttonClasses("primary", CTA)}>
                  Empezar gratis
                </Link>
                <Link href="/laboratorio" className={buttonClasses("secondary", CTA)}>
                  Probar el laboratorio
                </Link>
              </div>
              <span className="text-sm text-bruma">
                Plan gratis: {PLACEHOLDERS.limit} pruebas al día con oro. Sin tarjeta.{" "}
                <Link
                  href="/que-es-el-trading"
                  className="font-semibold text-lampara hover:underline"
                >
                  ¿Qué es el trading?
                </Link>
              </span>
            </div>

            <div className="animate-float lg:col-span-6">
              <EquityPreview />
            </div>
          </div>
        </section>

        {/* Secciones internas con respiro amplio */}
        <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-24 px-6 lg:px-14">
          <section className="flex flex-col gap-8">
            <h2 className={SECTION_TITLE}>Tres caminos, un mismo faro</h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {PATHS.map((path) => (
                <Card key={path.title} className="flex flex-col gap-2">
                  <Eyebrow>{path.eyebrow}</Eyebrow>
                  <h3 className="text-[28px] font-bold">{path.title}</h3>
                  <p className="leading-relaxed text-bruma">{path.text}</p>
                </Card>
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-8">
            <h2 className={SECTION_TITLE}>Cómo funciona</h2>
            <ol className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {STEPS.map((step, index) => (
                <li key={step.title} className="flex flex-col gap-2.5">
                  <span
                    aria-hidden="true"
                    className="font-title text-[44px] font-bold text-lampara"
                  >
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
            <Link href="/empezar" className={buttonClasses("primary", CTA)}>
              Empezar gratis
            </Link>
          </section>
        </div>
      </main>

      <div className="mt-20 w-full border-t border-linea/50 px-6 lg:px-14">
        <SiteFooter />
      </div>
    </div>
  );
}
