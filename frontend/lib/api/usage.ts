"use client";

// Contador SIMULADO de pruebas del plan gratis. El límite real todavía no está definido.
import { localDate } from "@/lib/dates";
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

function countFrom(raw: string | null) {
  const usage = parseStored(raw, isUsage);
  return usage?.date === localDate() ? usage.count : 0;
}

export function registerRun() {
  const count = countFrom(readStored(KEY)) + 1;
  writeStored(KEY, JSON.stringify({ date: localDate(), count } satisfies Usage));
}

export const useRunsToday = () => countFrom(useStored(KEY) ?? null);
