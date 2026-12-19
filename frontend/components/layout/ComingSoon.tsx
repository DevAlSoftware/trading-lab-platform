import { RiskNotice } from "@/components/ui/RiskNotice";
import type { RISK_TEXT } from "@/lib/brand";

/** Pantalla provisional (dentro del panel) para las zonas de pasos que faltan. */
export function ComingSoon({ title, notice }: { title: string; notice?: keyof typeof RISK_TEXT }) {
  return (
    <main className="flex flex-col gap-7 px-6 py-9 lg:px-10">
      <h1 className="text-4xl font-bold">{title}</h1>
      <p className="text-lg text-bruma">Esta zona todavía está en construcción.</p>
      <RiskNotice variant={notice} />
    </main>
  );
}
