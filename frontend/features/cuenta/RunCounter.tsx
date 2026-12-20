"use client";

import { useRunsToday } from "@/lib/api/usage";
import { usePlan } from "@/lib/api/plan";

export function RunCounter() {
  const runs = useRunsToday();
  const plan = usePlan();
  return (
    <p className="text-[13px] text-bruma">
      Plan {plan.name}: {runs} de {plan.limit("testsPerDay")} pruebas hoy
    </p>
  );
}
