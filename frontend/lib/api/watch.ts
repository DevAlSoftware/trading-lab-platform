"use client";

import { useMemo } from "react";
import { readStored, useStored, writeStored } from "@/lib/storage";
import { WATCH_BOARD } from "@/lib/mocks/watch";

export interface Watch {
  id: string;
  name: string;
  rule: string;
  lastAlert: string;
  active: boolean;
}

export interface WatchAlert {
  id: string;
  watchId: string;
  when: string;
  title: string;
  detail: string;
}

export interface WatchBoard {
  watches: Watch[];
  alerts: WatchAlert[];
}

const KEY = "faro.watches";

// Simulado: no hay datos de mercado en vivo. Se arranca con las vigilias de ejemplo.
function watchesFrom(raw: string | null): Watch[] {
  try {
    const value: unknown = JSON.parse(raw ?? "null");
    if (!Array.isArray(value)) return WATCH_BOARD.watches;
    return value.filter((w) => typeof w?.id === "string" && typeof w.name === "string");
  } catch {
    return WATCH_BOARD.watches;
  }
}

export function useWatchBoard(): WatchBoard {
  const raw = useStored(KEY) ?? null;
  return useMemo(() => ({ watches: watchesFrom(raw), alerts: WATCH_BOARD.alerts }), [raw]);
}

const save = (watches: Watch[]) => writeStored(KEY, JSON.stringify(watches));

export function toggleWatch(id: string) {
  save(watchesFrom(readStored(KEY)).map((w) => (w.id === id ? { ...w, active: !w.active } : w)));
}

export function addWatch(id: string, name: string, rule: string) {
  const others = watchesFrom(readStored(KEY)).filter((w) => w.id !== id);
  save([...others, { id, name, rule, lastAlert: "sin avisos todavía", active: true }]);
}
