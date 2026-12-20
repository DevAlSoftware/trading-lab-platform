import Link from "next/link";
import { Card, Eyebrow } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";

export default function DisciplinaPage() {
  return (
    <main className="flex flex-col gap-8 px-6 py-8 lg:px-10">
      <header className="flex flex-col gap-2">
        <Eyebrow>La Torre · Psicotrading</Eyebrow>
        <h1 className="text-3xl font-bold">Disciplina y control</h1>
        <p className="max-w-2xl text-bruma">
          Define tus límites diarios antes de operar y registra cada decisión en tu bitácora.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <Eyebrow>Reglas propias</Eyebrow>
          <h2 className="text-xl font-bold">Límites de sesión</h2>
          <p className="text-sm leading-relaxed text-bruma">
            Próximamente podrás configurar tu pérdida máxima diaria, máximo de operaciones por
            jornada y pausas obligatorias tras una racha negativa.
          </p>
        </Card>

        <Card>
          <Eyebrow>Bitácora</Eyebrow>
          <h2 className="text-xl font-bold">Diario de operaciones</h2>
          <p className="text-sm leading-relaxed text-bruma">
            Espacio para anotar por qué entraste, si respetaste tu plan y qué emociones sentiste en
            cada trade.
          </p>
        </Card>
      </div>

      <RiskNotice variant="panel" />
      <Link href="/aprender/ruta/3" className="text-sm font-semibold text-lampara hover:underline">
        Aprende la teoría: ruta Mente y disciplina →
      </Link>
    </main>
  );
}
