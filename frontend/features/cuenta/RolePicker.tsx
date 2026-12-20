"use client";

import Link from "next/link";
import { PublicShell } from "@/components/layout/PublicShell";
import { Eyebrow } from "@/components/ui/Card";
import { RISK_TEXT } from "@/lib/brand";
import { setRole } from "@/lib/api/session";
import { ROLES } from "@/lib/roles";
import { useRequireSession } from "./useRequireSession";

export function RolePicker() {
  const session = useRequireSession();
  if (!session) return null;

  return (
    <PublicShell current="/empezar/camino" action={{ href: "/hoy", label: "Hoy" }}>
      <main className="flex flex-col gap-14">
        <div className="flex max-w-[860px] flex-col gap-3.5">
          <span className="text-[15px] text-bruma">Paso 2 de 2 · Tu cuenta ya está creada</span>
          <h1 className="text-[52px] leading-[1.08] font-bold tracking-tight">
            Mara te recibe. ¿Por dónde quieres empezar?
          </h1>
          <p className="text-[19px] leading-relaxed text-bruma">
            Elige el perfil que más se parece a ti hoy. Puedes cambiarlo cuando quieras desde tu
            panel.
          </p>
        </div>
        <div className="grid gap-5 lg:grid-cols-3">
          {ROLES.map((role) => (
            <Link
              key={role.id}
              href={role.href}
              onClick={() => setRole(role.id)}
              className="flex flex-col gap-3 rounded-card border border-linea bg-marea p-8 hover:border-lampara"
            >
              <Eyebrow>{role.eyebrow}</Eyebrow>
              <span className="font-title text-[32px] leading-tight font-bold">{role.title}</span>
              <span className="leading-relaxed text-bruma">{role.text}</span>
              <span className="mt-auto pt-2 font-semibold text-lampara">{role.cta}</span>
            </Link>
          ))}
        </div>
      </main>
      <footer className="mt-auto border-t border-linea pt-7 text-sm leading-relaxed text-bruma">
        <span role="note" aria-label="Aviso de riesgo">
          <strong className="text-coral">Aviso de riesgo.</strong> {RISK_TEXT.roles}
        </span>
      </footer>
    </PublicShell>
  );
}
