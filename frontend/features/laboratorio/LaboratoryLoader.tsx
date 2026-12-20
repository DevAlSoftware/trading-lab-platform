"use client";

import { useSearchParams } from "next/navigation";
import { findStrategy } from "@/lib/api/library";
import { EXAMPLE_STRATEGIES } from "@/lib/mocks/examples";
import { Laboratory } from "./Laboratory";

/** Abre el constructor con una estrategia guardada o de ejemplo, si la dirección lo pide. */
export function LaboratoryLoader() {
  const params = useSearchParams();
  const saved = params.get("estrategia");
  const example = params.get("ejemplo");
  const initial = saved ? findStrategy(saved) : EXAMPLE_STRATEGIES.find((e) => e.id === example);

  return <Laboratory key={`${saved}-${example}`} initial={initial} />;
}
