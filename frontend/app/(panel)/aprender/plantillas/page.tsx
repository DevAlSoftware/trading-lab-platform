import type { Metadata } from "next";
import { Screen } from "@/components/layout/Screen";
import { Card } from "@/components/ui/Card";
import { Tag } from "@/components/ui/Tag";
import { PlanGate } from "@/features/planes/PlanGate";

export const metadata: Metadata = { title: "Plantillas de Excel" };

const TEMPLATES = ["Plan de trading", "Registro de operaciones", "Seguimiento de progreso"];

export default function Page() {
  return (
    <Screen eyebrow="El Puerto" title="Plantillas de Excel">
      <PlanGate feature="excelTemplates">
        <div className="grid gap-5 lg:grid-cols-3">
          {TEMPLATES.map((name) => (
            <Card key={name}>
              <h2 className="text-lg font-bold">{name}</h2>
              <div>
                <Tag>Próximamente</Tag>
              </div>
            </Card>
          ))}
        </div>
      </PlanGate>
    </Screen>
  );
}
