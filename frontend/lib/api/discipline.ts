"use client";

// Bitácora SIMULADA: todo queda en este navegador. La racha premia el hábito, nunca resultados.
import { useMemo } from "react";
import { localDate, previousDay } from "@/lib/dates";
import { readStored, useStored, writeStored } from "@/lib/storage";

export const MOODS = ["Tranquilo", "Ansioso", "Cansado", "Eufórico"] as const;
export type Mood = (typeof MOODS)[number];

export interface CheckIn {
  date: string;
  mood: Mood;
  hasPlan: boolean;
}

export interface Limits {
  maxTrades: number;
  /** Porcentaje de la cuenta. */
  maxDailyLossPct: number;
}

export interface Entry {
  id: string;
  date: string;
  /** Una nota no cuenta como operación. */
  kind: "trade" | "note";
  market: string;
  /** Porcentaje de la cuenta; negativo si fue pérdida. */
  resultPct: number;
  followedPlan: boolean;
  text: string;
}

export interface Review {
  date: string;
  text: string;
}

export interface Discipline {
  checkIns: CheckIn[];
  limits: Limits;
  entries: Entry[];
  reviews: Review[];
}

const KEYS = {
  checkIns: "faro.checkins",
  limits: "faro.limits",
  entries: "faro.journal",
  reviews: "faro.reviews",
};

export const DEFAULT_LIMITS: Limits = { maxTrades: 3, maxDailyLossPct: 1 };

type Obj = Record<string, unknown>;

function parse(raw: string | null): unknown {
  try {
    return JSON.parse(raw ?? "null");
  } catch {
    return null;
  }
}

const list = <T>(raw: string | null, isValid: (item: Obj) => boolean): T[] => {
  const value = parse(raw);
  if (!Array.isArray(value)) return [];
  return value.filter((item) => typeof item === "object" && item && isValid(item)) as T[];
};

const checkInsFrom = (raw: string | null) =>
  list<CheckIn>(raw, (c) => typeof c.date === "string" && MOODS.includes(c.mood as Mood));

const entriesFrom = (raw: string | null) =>
  list<Entry>(
    raw,
    (e) => typeof e.date === "string" && typeof e.text === "string" && Number.isFinite(e.resultPct),
  );

const reviewsFrom = (raw: string | null) =>
  list<Review>(raw, (r) => typeof r.date === "string" && typeof r.text === "string");

function limitsFrom(raw: string | null): Limits {
  const value = parse(raw) as Partial<Limits> | null;
  return Number(value?.maxTrades) > 0 && Number(value?.maxDailyLossPct) > 0
    ? (value as Limits)
    : DEFAULT_LIMITS;
}

/** `undefined` mientras carga. */
export function useDiscipline(): Discipline | undefined {
  const checkIns = useStored(KEYS.checkIns);
  const limits = useStored(KEYS.limits);
  const entries = useStored(KEYS.entries);
  const reviews = useStored(KEYS.reviews);
  return useMemo(
    () =>
      checkIns === undefined
        ? undefined
        : {
            checkIns: checkInsFrom(checkIns),
            limits: limitsFrom(limits ?? null),
            entries: entriesFrom(entries ?? null),
            reviews: reviewsFrom(reviews ?? null),
          },
    [checkIns, limits, entries, reviews],
  );
}

const write = (key: string, value: unknown) => writeStored(key, JSON.stringify(value));

export function saveCheckIn(mood: Mood, hasPlan: boolean) {
  const date = localDate();
  const others = checkInsFrom(readStored(KEYS.checkIns)).filter((c) => c.date !== date);
  write(KEYS.checkIns, [...others, { date, mood, hasPlan }]);
}

export const saveLimits = (limits: Limits) => write(KEYS.limits, limits);

export function addEntry(entry: Omit<Entry, "id" | "date">) {
  const id = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const entries = entriesFrom(readStored(KEYS.entries));
  write(KEYS.entries, [{ ...entry, id, date: localDate() }, ...entries]);
}

export function saveReview(text: string) {
  const date = localDate();
  const others = reviewsFrom(readStored(KEYS.reviews)).filter((r) => r.date !== date);
  write(KEYS.reviews, [{ date, text }, ...others]);
}

/** Operaciones y pérdida neta de un día frente a los límites propios. */
export function dayStatus({ entries, limits }: Discipline, date = localDate()) {
  const trades = entries.filter((e) => e.date === date && e.kind === "trade");
  const net = trades.reduce((sum, e) => sum + e.resultPct, 0);
  // Se redondea para que 0,7 + 0,3 cuente como 1.
  const lossPct = Math.max(0, Math.round(-net * 100) / 100);
  return {
    trades: trades.length,
    lossPct,
    reached: trades.length >= limits.maxTrades || lossPct >= limits.maxDailyLossPct,
  };
}

/**
 * Días seguidos con check-in. El escudo perdona un solo día sin anotar por racha; el día
 * perdonado no suma. Hoy sin check-in todavía no rompe nada.
 */
export function streak(dates: string[], today = localDate()) {
  const done = new Set(dates);
  let day = done.has(today) ? today : previousDay(today);
  let days = 0;
  let shieldUsed = false;
  for (;;) {
    if (done.has(day)) days += 1;
    else if (!shieldUsed && days > 0 && done.has(previousDay(day))) shieldUsed = true;
    else break;
    day = previousDay(day);
  }
  return { days, shieldUsed };
}
