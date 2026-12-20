import type { Metadata } from "next";
import { Screen } from "@/components/layout/Screen";
import { Card } from "@/components/ui/Card";
import { getGlossary } from "@/lib/api/courses";

export const metadata: Metadata = { title: "Glosario" };

export default async function Page() {
  return (
    <Screen eyebrow="El Puerto" title="Glosario">
      <p className="text-sm text-bruma">Las definiciones son borradores pendientes de revisión.</p>
      <Card>
        <dl className="grid gap-4 sm:grid-cols-2">
          {(await getGlossary()).map(({ term, definition }) => (
            <div key={term} className="flex flex-col gap-1">
              <dt className="font-semibold">{term}</dt>
              <dd className="text-sm text-bruma">
                {definition ?? "Definición pendiente de revisión."}
              </dd>
            </div>
          ))}
        </dl>
      </Card>
    </Screen>
  );
}
