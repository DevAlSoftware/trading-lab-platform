"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useSession } from "@/lib/api/session";

/** Manda a /entrar si nadie entró. Devuelve la sesión cuando ya está lista. */
export function useRequireSession() {
  const session = useSession();
  const router = useRouter();
  useEffect(() => {
    if (session === null) router.replace("/entrar");
  }, [session, router]);
  return session ?? null;
}
