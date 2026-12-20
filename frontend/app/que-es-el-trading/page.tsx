import type { Metadata } from "next";
import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { buttonClasses } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { getGlossary } from "@/lib/api/courses";

export const metadata: Metadata = { title: "¿Qué es el trading?" };

// Borrador: el contenido lo valida una persona experta antes de publicar.
const SECTIONS = [
  {
    title: "Qué es",
    text: "Es comprar y vender algo, como oro o un índice de acciones, buscando aprovechar los cambios de su precio. No es un sueldo ni un ingreso asegurado.",
  },
  {
    title: "Cómo se gana y cómo se pierde",
    text: "Si el precio se mueve a tu favor, ganas; si se mueve en contra, pierdes. Cada operación además tiene costos, así que puedes perder incluso cuando el precio casi no se mueve.",
  },
  {
    title: "El riesgo del apalancamiento",
    text: "El apalancamiento te deja mover una posición más grande que tu dinero. Multiplica las ganancias y también las pérdidas: un movimiento pequeño en contra puede llevarse una parte grande de tu cuenta, o toda.",
  },
  {
    title: "Qué es una estrategia",
    text: "Son reglas escritas antes de operar: cuándo entrar, cuándo salir y cuánto arriesgar. Probarlas con datos del pasado sirve para encontrar fallas, pero no dice qué va a pasar después.",
  },
];

const DOES = [
  "Te enseña con lecciones cortas y ejercicios.",
  "Prueba tus reglas con datos históricos, con costos incluidos.",
  "Te ayuda a llevar un diario y a respetar tus propios límites.",
];

const DOES_NOT = [
  "No te dice qué ni cuándo comprar o vender.",
  "No es asesoría de inversión ni promete ganancias.",
  "No opera por ti ni se conecta a tu bróker, y nunca pide sus claves.",
];

const List = ({ items }: { items: string[] }) => (
  <ul className="list-disc pl-5 leading-relaxed text-bruma">
    {items.map((item) => (
      <li key={item}>{item}</li>
    ))}
  </ul>
);

export default async function Page() {
  const terms = (await getGlossary()).filter((t) => t.definition);
  return (
    <PublicShell current="/que-es-el-trading">
      <main className="flex flex-col gap-8">
        <div className="flex max-w-[760px] flex-col gap-3.5">
          <h1 className="text-4xl leading-tight font-bold lg:text-[52px]">¿Qué es el trading?</h1>
          <p className="text-[19px] leading-relaxed text-bruma">
            Una explicación corta, sin jerga, para antes de arriesgar un peso.
          </p>
          <div>
            <Tag tone="lampara">Borrador pendiente de revisión</Tag>
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-2">
          {SECTIONS.map((section) => (
            <Card key={section.title}>
              <h2 className="text-xl font-bold">{section.title}</h2>
              <p className="leading-relaxed text-bruma">{section.text}</p>
            </Card>
          ))}
          <Card accent="bahia">
            <h2 className="text-xl font-bold">Qué hace Faro</h2>
            <List items={DOES} />
          </Card>
          <Card accent="coral">
            <h2 className="text-xl font-bold">Qué NO hace Faro</h2>
            <List items={DOES_NOT} />
          </Card>
        </div>

        <Card>
          <Eyebrow>Glosario corto</Eyebrow>
          <dl className="grid gap-4 sm:grid-cols-2">
            {terms.map(({ term, definition }) => (
              <div key={term} className="flex flex-col gap-1">
                <dt className="font-semibold">{term}</dt>
                <dd className="text-sm text-bruma">{definition}</dd>
              </div>
            ))}
          </dl>
        </Card>

        <Link href="/empezar" className={buttonClasses("primary", "self-start")}>
          Empezar en 1 minuto
        </Link>
      </main>
      <SiteFooter />
    </PublicShell>
  );
}
