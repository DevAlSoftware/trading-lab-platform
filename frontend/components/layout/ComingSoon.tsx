import { RiskNotice } from "@/components/ui/RiskNotice";
import { PublicNav } from "./PublicNav";

/** Pantalla provisional para las rutas de pasos que faltan. */
export function ComingSoon({ title }: { title: string }) {
  return (
    <main className="mx-auto flex max-w-[1180px] flex-col gap-8 px-6 pb-12">
      <PublicNav />
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="text-lg text-bruma">Esta zona todavía está en construcción.</p>
      <RiskNotice />
    </main>
  );
}
