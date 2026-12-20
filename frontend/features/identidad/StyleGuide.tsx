import { IslandScene } from "@/components/brand/IslandScene";
import { Logo } from "@/components/brand/Logo";
import { MaraSays } from "@/components/brand/Mara";
import { Button } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { Table } from "@/components/ui/Table";
import { Tag } from "@/components/ui/Tag";
import { APP_NAV } from "@/lib/navigation";
import { GAMIFICATION, INTRO, PALETTE, VOICE } from "./content";

const LIGHTS = ["Puerto", "Astillero", "Vigilancia", "Bitácora"];

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-6">
      <h2 className="text-[34px] font-bold">{title}</h2>
      {children}
    </section>
  );
}

function List({ title, tone, items }: { title: string; tone: "bahia" | "coral"; items: string[] }) {
  return (
    <Card accent={tone}>
      <h3 className={`text-xl font-bold ${tone === "bahia" ? "text-bahia" : "text-coral"}`}>
        {title}
      </h3>
      <ul className="flex list-disc flex-col gap-2 pl-5 leading-normal">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </Card>
  );
}

export function StyleGuide() {
  return (
    <main className="mx-auto flex max-w-[1288px] flex-col gap-[72px] px-6 pt-14 pb-16">
      <header className="grid items-center gap-10 lg:grid-cols-2">
        <div className="flex flex-col items-start gap-[18px]">
          <Logo size="lg" />
          <Eyebrow tone="lampara">{INTRO.eyebrow}</Eyebrow>
          <h1 className="text-4xl leading-[1.06] font-bold tracking-tight md:text-[52px]">
            {INTRO.title}
          </h1>
          <p className="text-lg leading-relaxed text-bruma">{INTRO.text}</p>
        </div>
        <IslandScene
          nodes={LIGHTS.map((label, index) => ({ label, lit: index < 2 }))}
          className="h-[380px] rounded-hero border border-linea"
        />
      </header>

      <Section title="Cómo se navega">
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {APP_NAV.map((item) => (
            <li
              key={item.id}
              className="flex flex-col gap-1.5 rounded-card border border-linea bg-marea p-[22px]"
            >
              <span className="font-title text-[22px] font-bold">{item.label}</span>
              <span className="text-sm text-bruma">{item.island}</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Color">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {PALETTE.map((color) => (
            <li key={color.name} className="flex flex-col gap-2">
              <span className={`h-[84px] rounded-control border border-linea ${color.swatch}`} />
              <span className="font-title font-bold">{color.name}</span>
              <span className="text-[13px] text-bruma">
                {color.hex} · {color.use}
              </span>
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Letra">
        <Card>
          <span className="font-title text-[44px] leading-none font-bold">Aa Space Grotesk</span>
          <span className="text-sm text-bruma">Títulos y números</span>
          <span className="text-xl">Aa Inter para el texto de lectura, con espacio.</span>
        </Card>
      </Section>

      <Section title="Componentes">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Acción principal</Button>
          <Button variant="secondary">Secundaria</Button>
          <Button disabled>Desactivada</Button>
          <Tag>En pausa</Tag>
          <Tag tone="bahia">Vigilando · modo práctica</Tag>
          <Tag tone="lampara">Vista de ejemplo</Tag>
          <Tag tone="coral">Datos sintéticos</Tag>
        </div>
        <Card>
          <span className="text-sm text-bruma">2 de 6 lecciones</span>
          <ProgressBar value={2} max={6} label="Avance de ejemplo" />
        </Card>
        <Table
          caption="Tabla de ejemplo"
          rows={[
            { name: "Operaciones", train: "131", check: "55" },
            { name: "Peor racha perdedora", train: "7", check: "6" },
          ]}
          rowKey={(row) => row.name}
          columns={[
            { key: "name", header: "Métrica (ejemplo)", rowHeader: true, cell: (r) => r.name },
            { key: "train", header: "Prueba", align: "right", cell: (r) => r.train },
            { key: "check", header: "Validación", align: "right", cell: (r) => r.check },
          ]}
        />
        <MaraSays>Si algo no queda claro, vuelve a la lección, no hay prisa.</MaraSays>
      </Section>

      <Section title="Gamificación sana">
        <div className="grid gap-6 md:grid-cols-2">
          <List title="Sí" tone="bahia" items={GAMIFICATION.yes} />
          <List title="Nunca" tone="coral" items={GAMIFICATION.never} />
        </div>
      </Section>

      <Section title="Cómo hablamos">
        <div className="grid gap-6 md:grid-cols-2">
          <List title="Decimos" tone="bahia" items={VOICE.say} />
          <List title="No decimos" tone="coral" items={VOICE.dontSay} />
        </div>
        <RiskNotice />
      </Section>
    </main>
  );
}
