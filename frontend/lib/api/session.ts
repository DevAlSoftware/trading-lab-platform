"use client";

// Cuenta SIMULADA: vive solo en este navegador. No hay contraseña ni envío a ningún servidor.
import { useMemo } from "react";
import type { RoleId } from "@/lib/roles";
import { parseStored, readStored, useStored, writeStored } from "@/lib/storage";

const KEY = "faro.session";

export interface Session {
  name: string;
  email: string;
  role: RoleId | null;
}

function isSession(value: unknown): value is Session {
  const s = value as Partial<Session> | null;
  return typeof s?.name === "string" && typeof s.email === "string";
}

export const getSession = () => parseStored(readStored(KEY), isSession);
export const signIn = (name: string, email: string) =>
  writeStored(KEY, JSON.stringify({ name, email, role: null } satisfies Session));
export const signOut = () => writeStored(KEY, null);

export function setRole(role: RoleId) {
  const session = getSession();
  if (session) writeStored(KEY, JSON.stringify({ ...session, role }));
}

/** `undefined` mientras carga; `null` si nadie entró. */
export function useSession(): Session | null | undefined {
  const raw = useStored(KEY);
  return useMemo(() => (raw === undefined ? undefined : parseStored(raw, isSession)), [raw]);
}
