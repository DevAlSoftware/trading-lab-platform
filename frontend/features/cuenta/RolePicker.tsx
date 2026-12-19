"use client";

import Link from "next/link";
import { Logo } from "@/components/layout/Logo";
import { Eyebrow } from "@/components/ui/Card";
import { RISK_TEXT } from "@/lib/brand";
import { setRole } from "@/lib/api/session";
import { ROLES } from "@/lib/roles";
import { useRequireSession } from "./useRequireSession";

export function RolePicker() {
  const session = useRequireSession();
  if (!session) return null;

  return (
    <div className="mx-auto flex max-w-[1100px] flex-col gap-14 px-6">
      <header className="flex flex-wrap items-center justify-between gap-4 py-6">
        <Logo />
        <span className="text-[15px] text-bruma">Paso 2 de 2 · Tu cuenta ya está creada</span>
      </header>
      <main className="flex flex-col gap-14">
        <div className="flex max-w-[760px] flex-col gap-3.5">
          <h1 className="text-[52px] leading-[1.08] font-bold tracking-tight">
            Mara te recibe. ¿Por dónde querés empezar?
          </h1>
          <p className="text-[19px] leading-relaxed text-bruma">
            Elegí el camino que más se parece a vos hoy. Podés cambiarlo cuando quieras desde tu
            panel.
          </p>
        </div>
        <div className="flex flex-wrap gap-5">
          {ROLES.map((role) => (
            <Link
              key={role.id}
              href={role.href}
              onClick={() => setRole(role.id)}
              className="flex flex-[1_1_440px] flex-col gap-3 rounded-card border border-linea bg-marea p-8 hover:border-lampara"
            >
              <Eyebrow>{role.eyebrow}</Eyebrow>
              <span className="font-title text-[32px] font-bold">{role.title}</span>
              <span className="leading-relaxed text-bruma">{role.text}</span>
              <span className="mt-2 font-semibold text-lampara">{role.cta}</span>
            </Link>
          ))}
        </div>
      </main>
      <footer className="border-t border-linea pt-7 pb-12 text-sm leading-relaxed text-bruma">
        <span role="note" aria-label="Aviso de riesgo">
          <strong className="text-coral">Aviso de riesgo.</strong> {RISK_TEXT.roles}
        </span>
      </footer>
    </div>
  );
}
