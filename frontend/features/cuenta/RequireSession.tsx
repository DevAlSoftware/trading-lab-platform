"use client";

import { useRequireSession } from "./useRequireSession";

/** Zona privada: sin sesión no se pinta y se manda a /empezar. */
export function RequireSession({ children }: { children: React.ReactNode }) {
  return useRequireSession() ? children : null;
}
