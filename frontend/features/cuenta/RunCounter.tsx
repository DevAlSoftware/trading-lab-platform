"use client";

import { useRunsToday } from "@/lib/api/usage";
import { PLACEHOLDERS } from "@/lib/brand";

export function RunCounter() {
  const runs = useRunsToday();
  return (
    <p className="text-[13px] text-bruma">
      Plan Gratis: {runs} de {PLACEHOLDERS.limit} pruebas hoy
    </p>
  );
}
