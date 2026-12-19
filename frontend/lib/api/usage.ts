"use client";

// Contador SIMULADO de pruebas del plan gratis. El límite real todavía no está definido.
import { parseStored, readStored, useStored, writeStored } from "@/lib/storage";

const KEY = "faro.runs";

interface Usage {
  date: string;
  count: number;
}

function isUsage(value: unknown): value is Usage {
  const u = value as Partial<Usage> | null;
  return typeof u?.date === "string" && typeof u.count === "number";
}

// Fecha local: el contador se reinicia a la medianoche de la persona.
const today = () => new Date().toLocaleDateString("sv-SE");

function countFrom(raw: string | null) {
  const usage = parseStored(raw, isUsage);
  return usage?.date === today() ? usage.count : 0;
}

export function registerRun() {
  const count = countFrom(readStored(KEY)) + 1;
  writeStored(KEY, JSON.stringify({ date: today(), count } satisfies Usage));
}

export const useRunsToday = () => countFrom(useStored(KEY) ?? null);
