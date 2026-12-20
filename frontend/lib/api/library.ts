"use client";

// Estrategias y pruebas guardadas en este navegador (simulado hasta tener cuentas reales).
import { useMemo } from "react";
import { parseForm } from "@/features/laboratorio/parse";
import type { FormState } from "@/features/laboratorio/strategy";
import type { BacktestReport } from "@/lib/api";
import { readStored, useStored, writeStored } from "@/lib/storage";

const STRATEGIES = "faro.strategies";
const TESTS = "faro.tests";
// Cada reporte pesa bastante: solo se guardan las últimas pruebas.
export const KEPT_TESTS = 5;

export interface SavedStrategy {
  id: string;
  savedAt: string;
  hypothesis: string;
  form: FormState;
}

export interface SavedTest extends SavedStrategy {
  report: BacktestReport;
}

const newId = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
const text = (value: unknown) => (typeof value === "string" ? value : "");

function parseList(raw: string | null): Record<string, unknown>[] {
  try {
    const value: unknown = JSON.parse(raw ?? "[]");
    return Array.isArray(value) ? value.filter((v) => typeof v === "object" && v !== null) : [];
  } catch {
    return [];
  }
}

function strategiesFrom(raw: string | null): SavedStrategy[] {
  return parseList(raw).flatMap((item) => {
    const form = parseForm(item.form);
    if (!form) return [];
    const { id, savedAt, hypothesis } = item;
    return [{ id: text(id), savedAt: text(savedAt), hypothesis: text(hypothesis), form }];
  });
}

function testsFrom(raw: string | null): SavedTest[] {
  return parseList(raw).flatMap((item) => {
    const form = parseForm(item.form);
    const report = item.report as BacktestReport | undefined;
    if (!form || !report?.in_sample || !Array.isArray(report.trades)) return [];
    const { id, savedAt, hypothesis } = item;
    return [{ id: text(id), savedAt: text(savedAt), hypothesis: text(hypothesis), form, report }];
  });
}

/** `undefined` mientras carga. */
function useList<T>(key: string, from: (raw: string | null) => T[]) {
  const raw = useStored(key);
  return useMemo(() => (raw === undefined ? undefined : from(raw)), [raw, from]);
}

export const useStrategies = () => useList(STRATEGIES, strategiesFrom);
export const useTests = () => useList(TESTS, testsFrom);

export const findStrategy = (id: string) =>
  strategiesFrom(readStored(STRATEGIES)).find((s) => s.id === id);

const write = (key: string, list: unknown[]) => writeStored(key, JSON.stringify(list));

function add(entries: Pick<SavedStrategy, "form" | "hypothesis">[]) {
  const savedAt = new Date().toISOString();
  const added = entries.map((e) => ({ ...e, id: newId(), savedAt }));
  write(STRATEGIES, [...added, ...strategiesFrom(readStored(STRATEGIES))]);
}

export const saveStrategy = (form: FormState, hypothesis: string) => add([{ form, hypothesis }]);

export function duplicateStrategy({ form, hypothesis }: SavedStrategy) {
  add([{ form: { ...form, name: `${form.name} (copia)`.slice(0, 80) }, hypothesis }]);
}

export function removeStrategy(id: string) {
  write(
    STRATEGIES,
    strategiesFrom(readStored(STRATEGIES)).filter((s) => s.id !== id),
  );
}

export function exportStrategies(list: SavedStrategy[]) {
  const strategies = list.map(({ form, hypothesis }) => ({ form, hypothesis }));
  return JSON.stringify({ version: 1, strategies }, null, 2);
}

/** Devuelve cuántas entraron. Si alguna no es válida, no entra ninguna. */
export function importStrategies(content: string) {
  const invalid = new Error("El archivo no tiene estrategias con el formato esperado.");
  let data: { version?: unknown; strategies?: unknown } | null;
  try {
    data = JSON.parse(content);
  } catch {
    throw invalid;
  }
  if (data?.version !== 1 || !Array.isArray(data.strategies) || !data.strategies.length) {
    throw invalid;
  }
  const entries = data.strategies.map((item: { form?: unknown; hypothesis?: unknown }) => {
    const form = parseForm(item?.form);
    if (!form) throw invalid;
    return { form, hypothesis: text(item.hypothesis) };
  });
  add(entries);
  return entries.length;
}

export function saveTest(form: FormState, hypothesis: string, report: BacktestReport) {
  const test: SavedTest = {
    id: newId(),
    savedAt: new Date().toISOString(),
    hypothesis,
    form,
    report,
  };
  write(TESTS, [test, ...testsFrom(readStored(TESTS))].slice(0, KEPT_TESTS));
  return test.id;
}
