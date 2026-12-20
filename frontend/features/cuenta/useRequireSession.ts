"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef } from "react";
import { useSession } from "@/lib/api/session";

/**
 * Manda a /empezar si nadie entró, y al inicio si la persona cierra sesión estando adentro.
 * Devuelve la sesión cuando ya está lista.
 */
export function useRequireSession() {
  const session = useSession();
  const router = useRouter();
  const wasSignedIn = useRef(false);
  useEffect(() => {
    if (session) wasSignedIn.current = true;
    else if (session === null) router.replace(wasSignedIn.current ? "/" : "/empezar");
  }, [session, router]);
  return session ?? null;
}
