import { notFound } from "next/navigation";
import { PanelSidebar } from "@/components/layout/PanelSidebar";
import { PublicNav } from "@/components/layout/PublicNav";
import { Button } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { Table } from "@/components/ui/Table";
import { Tag } from "@/components/ui/Tag";
import { BRAND, PLACEHOLDERS } from "@/lib/brand";

const COLORS = [
  ["Noche", "bg-noche"],
  ["Marea", "bg-marea"],
  ["Lámpara", "bg-lampara"],
  ["Bahía", "bg-bahia"],
  ["Coral", "bg-coral"],
  ["Espuma", "bg-espuma"],
];

// Muestra de tokens y componentes base, solo en desarrollo. La guía completa es el paso 7.
export default function Identidad() {
  if (process.env.NODE_ENV === "production") notFound();
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-8 px-6 pb-16">
      <PublicNav />
      <h1 className="text-4xl font-bold">Componentes base · {BRAND.full}</h1>
      <div className="grid grid-cols-3 gap-4 md:grid-cols-6">
        {COLORS.map(([name, background]) => (
          <div key={name} className="flex flex-col gap-2">
            <div className={`h-20 rounded-notice border border-linea ${background}`} />
            <span className="text-sm">{name}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <Button>Acción principal</Button>
        <Button variant="secondary">Secundaria</Button>
        <Button disabled>Desactivada</Button>
        <Tag>En pausa</Tag>
        <Tag tone="bahia">Vigilando</Tag>
        <Tag tone="lampara">Vista de ejemplo</Tag>
        <Tag tone="coral">Datos sintéticos de ejemplo</Tag>
      </div>
      <Card>
        <Eyebrow>El Astillero</Eyebrow>
        <h2 className="text-2xl font-bold">Tarjeta</h2>
        <p className="text-bruma">Fondo Marea, borde de línea y radio de 18 px.</p>
      </Card>
      <Table
        caption="Tabla de muestra"
        rowKey={(row) => row.feature}
        rows={[{ feature: "Pruebas al día", free: PLACEHOLDERS.limit, paid: PLACEHOLDERS.limit }]}
        columns={[
          { key: "feature", header: "Función", cell: (row) => row.feature },
          { key: "free", header: "Marinero", cell: (row) => row.free },
          { key: "paid", header: "Navegante", cell: (row) => row.paid, highlight: true },
        ]}
      />
      <RiskNotice />
      <div className="rounded-card border border-linea">
        <PanelSidebar />
      </div>
    </main>
  );
}
