import { Card, Eyebrow } from "@/components/ui/Card";

/** Encabezado y contenido de una pantalla de la app. */
export function Screen({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <main className="flex flex-col gap-7 px-6 py-8 lg:px-10">
      <header className="flex flex-col gap-1.5 border-b border-linea pb-5">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="text-3xl font-bold lg:text-[36px]">{title}</h1>
      </header>
      {children}
    </main>
  );
}

/** Bloque de una función que todavía no está construida. */
export function ComingSoon({ children }: { children: React.ReactNode }) {
  return (
    <Card>
      <p className="text-sm leading-relaxed text-bruma">Próximamente. {children}</p>
    </Card>
  );
}
