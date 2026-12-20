import type { Metadata } from "next";
import Link from "next/link";
import { Screen } from "@/components/layout/Screen";
import { buttonClasses } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { RunCounter } from "@/features/cuenta/RunCounter";

export const metadata: Metadata = { title: "Laboratorio" };

export default function Page() {
  return (
    <Screen eyebrow="El Astillero" title="Laboratorio">
      <div>
        <RunCounter />
      </div>
      <Card accent="lampara">
        <h2 className="text-xl font-bold">Nueva prueba</h2>
        <p className="text-sm text-bruma">
          Arma tus reglas y pruébalas con datos históricos antes de arriesgar dinero.
        </p>
        <div>
          <Link href="/laboratorio/nueva" className={buttonClasses()}>
            Armar estrategia
          </Link>
        </div>
      </Card>
      <Card>
        <Eyebrow>Últimas pruebas</Eyebrow>
        <p className="text-sm text-bruma">
          Próximamente. Aquí vas a ver las pruebas que guarde este navegador.
        </p>
      </Card>
    </Screen>
  );
}
