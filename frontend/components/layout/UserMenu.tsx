"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/components/ui/cn";
import { signOut, useSession } from "@/lib/api/session";
import { ACCOUNT_NAV } from "@/lib/brand";

const ITEM =
  "block w-full cursor-pointer rounded-control px-3.5 py-2.5 text-left text-sm text-bruma hover:bg-marea hover:text-espuma";

/** Menú de usuario: se abre hacia abajo en la barra móvil y hacia arriba en el menú lateral. */
export function UserMenu({ planName, placement }: { planName: string; placement: "up" | "down" }) {
  const session = useSession();
  const router = useRouter();

  return (
    <details
      className="group relative text-sm"
      onKeyDown={(e) => {
        if (e.key === "Escape") e.currentTarget.open = false;
      }}
      // Al elegir un destino, el menú se cierra.
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a, button")) e.currentTarget.open = false;
      }}
    >
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded-control border border-linea bg-marea/40 px-3.5 py-3 text-bruma transition-colors hover:border-lampara/50 hover:text-espuma">
        <span className="max-w-32 truncate">{session?.name ?? "Mi cuenta"}</span>
        <span className="font-semibold text-lampara">{planName}</span>
      </summary>
      <div
        className={cn(
          "absolute right-0 z-20 flex w-52 flex-col rounded-control border border-linea bg-noche p-1.5 lg:left-0 lg:w-full",
          placement === "up" ? "bottom-full mb-2" : "top-full mt-2",
        )}
      >
        {ACCOUNT_NAV.map((item) => (
          <Link key={item.href} href={item.href} className={ITEM}>
            {item.label}
          </Link>
        ))}
        {session ? (
          <button
            type="button"
            className={ITEM}
            onClick={() => {
              // Primero se sale de la zona privada, para que ella no mande a /entrar.
              router.push("/");
              signOut();
            }}
          >
            Salir
          </button>
        ) : (
          <Link href="/entrar" className={ITEM}>
            Entrar
          </Link>
        )}
      </div>
    </details>
  );
}
