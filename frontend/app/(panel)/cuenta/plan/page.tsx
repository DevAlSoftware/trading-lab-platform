import type { Metadata } from "next";
import { Card, Eyebrow } from "@/components/ui/Card";

export const metadata: Metadata = { title: "Mi plan" };

export default function Page() {
  return (
    <main className="flex flex-col gap-8 px-6 py-8 lg:px-10">
      <header className="flex flex-col gap-2">
        <Eyebrow>Tu cuenta</Eyebrow>
        <h1 className="text-3xl font-bold">Mi plan</h1>
      </header>
      <Card>
        <p className="text-sm leading-relaxed text-bruma">
          Próximamente. Aquí vas a ver tu plan, el uso del día y lo que se desbloquea al subir.
        </p>
      </Card>
    </main>
  );
}
