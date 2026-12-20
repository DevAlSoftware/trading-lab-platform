import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComingSoon, Screen } from "@/components/layout/Screen";
import { PlanGate } from "@/features/planes/PlanGate";
import { LEARNING_PATHS } from "@/lib/brand";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => LEARNING_PATHS.map(({ id }) => ({ id }));

const findPath = async (params: Props["params"]) => {
  const { id } = await params;
  return LEARNING_PATHS.find((path) => path.id === id);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await findPath(params))?.title ?? "Aprender" };
}

export default async function Page({ params }: Props) {
  const path = await findPath(params);
  if (!path) notFound();
  return (
    <Screen eyebrow={`Ruta ${path.id} · ${path.level}`} title={path.title}>
      <PlanGate feature={path.id === "1" ? "beginnerPath" : "advancedPaths"}>
        <ComingSoon>Aquí va el camino de lecciones de esta ruta.</ComingSoon>
      </PlanGate>
    </Screen>
  );
}
