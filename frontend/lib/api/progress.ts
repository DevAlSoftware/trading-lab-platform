"use client";

// Avance SIMULADO del curso, guardado en este navegador.
import { useMemo } from "react";
import { parseStored, readStored, useStored, writeStored } from "@/lib/storage";

const KEY = "faro.lessons";
// La vista de ejemplo arranca con las dos primeras hechas, como en el diseño.
const INITIAL = ["1", "p1-2"];

const isIds = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((id) => typeof id === "string");

const completedFrom = (raw: string | null) => parseStored(raw, isIds) ?? INITIAL;

export function toggleLesson(id: string) {
  const done = completedFrom(readStored(KEY));
  const next = done.includes(id) ? done.filter((other) => other !== id) : [...done, id];
  writeStored(KEY, JSON.stringify(next));
}

export function useCompletedLessons() {
  const raw = useStored(KEY) ?? null;
  return useMemo(() => completedFrom(raw), [raw]);
}
