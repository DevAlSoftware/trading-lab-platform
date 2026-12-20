import { PublicShell } from "@/components/layout/PublicShell";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Table } from "@/components/ui/Table";
import { PLACEHOLDERS } from "@/lib/brand";
import { comparisonRows, PLANS } from "@/lib/plans";
import { PlanCard } from "./PlanCard";

export function Plans() {
  const rows = comparisonRows();
  return (
    <PublicShell current="/planes" action={{ href: "/hoy", label: "Hoy" }}>
      <main className="flex flex-col gap-14">
        <div className="flex max-w-[760px] flex-col gap-3.5">
          <h1 className="text-[52px] leading-[1.08] font-bold tracking-tight">
            Elige cuánto quieres navegar
          </h1>
          <p className="text-[19px] leading-relaxed text-bruma">
            Empiezas gratis. Cuando necesites más pruebas, más cursos o La Vigía, subes de plan.
            Precios y límites: por definir.
          </p>
        </div>

        <div className="flex flex-wrap items-stretch gap-5">
          {PLANS.map((plan) => (
            <PlanCard key={plan.id} plan={plan} />
          ))}
        </div>

        <section className="flex flex-col gap-4">
          <h2 className="text-[34px] font-bold">Comparación</h2>
          <Table
            caption="Comparación de planes"
            rows={rows}
            rowKey={(feature) => feature.name}
            columns={[
              { key: "name", header: "Función", rowHeader: true, cell: (f) => f.name },
              ...PLANS.map((plan) => ({
                key: plan.id,
                header: plan.name,
                highlight: plan.recommended,
                cell: (f: (typeof rows)[number]) => f.values[plan.id],
              })),
            ]}
          />
          <p className="text-sm text-bruma">
            Cobro en COP con {PLACEHOLDERS.gateway}. Puedes cancelar cuando quieras.
          </p>
        </section>
      </main>
      <SiteFooter />
    </PublicShell>
  );
}
