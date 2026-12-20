import type { Metadata } from "next";
import Link from "next/link";
import { Screen } from "@/components/layout/Screen";
import { buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EXAMPLE_STRATEGIES } from "@/lib/mocks/examples";

export const metadata: Metadata = { title: "Estrategias de ejemplo" };

export default function Page() {
  return (
    <Screen eyebrow="El Astillero" title="Estrategias de ejemplo">
      <p className="text-sm text-bruma">
        Son puntos de partida para aprender a armar reglas, no recomendaciones.
      </p>
      <div className="grid gap-5 lg:grid-cols-2">
        {EXAMPLE_STRATEGIES.map(({ id, about, form }) => (
          <Card key={id}>
            <h2 className="text-lg font-bold">{form.name}</h2>
            <p className="text-sm text-bruma">{about}</p>
            <div className="mt-auto pt-2">
              <Link href={`/laboratorio/nueva?ejemplo=${id}`} className={buttonClasses()}>
                Copiar y editar
              </Link>
            </div>
          </Card>
        ))}
      </div>
    </Screen>
  );
}
