"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/components/layout/Logo";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { signIn, signOut, useSession } from "@/lib/api/session";
import { PLACEHOLDERS } from "@/lib/brand";

const INPUT = "min-h-11 rounded-control border border-linea bg-noche px-3.5";

export function SignIn() {
  const router = useRouter();
  const session = useSession();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  return (
    <main className="mx-auto flex max-w-xl flex-col gap-7 px-6 py-6">
      <Logo />
      <h1 className="text-4xl font-bold">Entrá a la isla</h1>
      {session ? (
        <Card>
          <p>
            Ya entraste como <strong>{session.name}</strong>.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href={session.role ? "/panel" : "/rol"} className={buttonClasses()}>
              Seguir
            </Link>
            <Button variant="secondary" onClick={signOut}>
              Usar otra cuenta
            </Button>
          </div>
        </Card>
      ) : (
        <form
          className="flex flex-col gap-4 rounded-card border border-linea bg-marea p-7"
          onSubmit={(e) => {
            e.preventDefault();
            signIn(name.trim(), email.trim());
            router.push("/rol");
          }}
        >
          <p className="text-bruma">
            Cuenta de prueba: se guarda solo en este navegador y no te pedimos contraseña.
          </p>
          <label className="flex flex-col gap-1.5">
            Nombre
            <input
              className={INPUT}
              required
              pattern=".*\S.*"
              maxLength={60}
              autoComplete="given-name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </label>
          <label className="flex flex-col gap-1.5">
            Correo
            <input
              className={INPUT}
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="flex items-start gap-2.5 text-sm leading-relaxed">
            <input type="checkbox" required className="mt-1 size-4 accent-lampara" />
            <span>
              Autorizo el tratamiento de mis datos (nombre y correo) para usar esta cuenta, según la
              Ley 1581 de 2012. Responsable: {PLACEHOLDERS.company}. Para consultar, corregir o
              borrar tus datos: {PLACEHOLDERS.contact}.
            </span>
          </label>
          <Button type="submit">Crear mi cuenta</Button>
        </form>
      )}
      <RiskNotice variant="roles" />
    </main>
  );
}
