import { Lighthouse } from "@/components/layout/Logo";
import { PublicShell } from "@/components/layout/PublicShell";
import { Button } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { Tag } from "@/components/ui/Tag";
import { BRAND, RISK_TEXT } from "@/lib/brand";
import { PALETTE, SPACES, WE_NEVER_SAY, WE_SAY } from "./content";

const H2 = "text-4xl font-bold";

function Phrases({ title, tone, list }: { title: string; tone: string; list: string[] }) {
  return (
    <Card className="p-8">
      <h3 className={`text-[22px] font-bold ${tone}`}>{title}</h3>
      <ul className="flex flex-col gap-3.5 text-lg">
        {list.map((phrase) => (
          <li key={phrase}>{phrase}</li>
        ))}
      </ul>
    </Card>
  );
}

export function StyleGuide() {
  return (
    <PublicShell>
      <main className="flex flex-col gap-20">
        <header className="flex flex-wrap items-center justify-between gap-12">
          <div className="flex max-w-[780px] flex-col gap-6">
            <div className="flex items-center gap-3.5">
              <Lighthouse size={44} />
              <span className="font-title text-[26px] font-bold">
                {BRAND.short} <span className="font-medium text-bruma">{BRAND.suffix}</span>
              </span>
            </div>
            <h1 className="text-5xl leading-none font-bold tracking-tight lg:text-[80px]">
              {BRAND.tagline}
            </h1>
            <p className="text-[22px] leading-normal text-bruma">
              Un faro para quien empieza en el trading: aprende, prueba con datos y practica
              disciplina, a tu ritmo. Propuesta de identidad v1: el nombre y los colores se pueden
              cambiar.
            </p>
          </div>
          <div className="flex size-[340px] shrink-0 items-center justify-center rounded-full border border-linea bg-marea">
            <Lighthouse size={220} />
          </div>
        </header>

        <section className="flex flex-col gap-7">
          <div className="flex max-w-[900px] flex-col gap-3.5">
            <Eyebrow>La historia</Eyebrow>
            <h2 className="text-[44px] leading-tight font-bold">La Isla del Mercado</h2>
            <p className="text-[19px] leading-relaxed text-bruma">
              {BRAND.character}, cuida el último faro de la isla. Cada persona que llega es un
              navegante que quiere cruzar el mercado sin naufragar. Mara no promete tesoros: enseña
              a leer el mar, a probar el barco y a respetar la tormenta. Ella es la voz de los
              cursos, de los videos animados y de los avisos de la plataforma.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {SPACES.map((space) => (
              <Card key={space.name}>
                <Eyebrow>{space.level}</Eyebrow>
                <h3 className="text-3xl font-bold">{space.name}</h3>
                <p className="leading-relaxed text-bruma">{space.text}</p>
                <span className="mt-auto text-sm text-lampara">
                  En la plataforma: {space.where}
                </span>
              </Card>
            ))}
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className={H2}>Paleta</h2>
          <ul className="grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-6">
            {PALETTE.map((color) => (
              <li key={color.name} className="flex flex-col gap-2.5">
                <span className={`h-[110px] rounded-notice border border-linea ${color.swatch}`} />
                <span className="font-semibold">{color.name}</span>
                <span className="text-sm text-bruma">
                  {color.hex} · {color.use}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className={H2}>Tipografía</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <Card className="p-8">
              <span className="text-sm text-bruma">Títulos · Space Grotesk</span>
              <span className="font-title text-[64px] leading-none font-bold">Aa 0123</span>
              <span className="font-title text-2xl font-medium text-bruma">
                Lee el mar antes de zarpar
              </span>
            </Card>
            <Card className="p-8">
              <span className="text-sm text-bruma">Texto · Inter</span>
              <span className="text-[64px] leading-none font-medium">Aa 0123</span>
              <span className="text-lg leading-normal text-bruma">
                Lecciones cortas, datos claros y avisos de riesgo siempre visibles.
              </span>
            </Card>
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className={H2}>Componentes</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Button>Acción principal</Button>
            <Button variant="secondary">Secundaria</Button>
            <Button disabled>Desactivada</Button>
            <Tag>En pausa</Tag>
            <Tag tone="bahia">Vigilando</Tag>
            <Tag tone="lampara">Vista de ejemplo</Tag>
            <Tag tone="coral">Datos sintéticos de ejemplo</Tag>
          </div>
        </section>

        <section className="flex flex-col gap-6">
          <h2 className={H2}>Cómo hablamos</h2>
          <div className="grid gap-5 md:grid-cols-2">
            <Phrases title="Decimos" tone="text-bahia" list={WE_SAY} />
            <Phrases title="Nunca decimos" tone="text-coral" list={WE_NEVER_SAY} />
          </div>
        </section>

        <RiskNotice
          text={`${RISK_TEXT.full} Este aviso va visible en cada pantalla de resultados.`}
        />
      </main>
    </PublicShell>
  );
}
