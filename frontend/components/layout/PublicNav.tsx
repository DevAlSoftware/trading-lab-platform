import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { PUBLIC_NAV } from "@/lib/brand";
import { Logo } from "./Logo";

export function PublicNav({
  action = { href: "/empezar", label: "Entrar" },
  current,
}: {
  /** Ruta actual: no se repite en el menú. */
  current?: string;
  action?: { href: string; label: string };
}) {
  return (
    <header className="flex min-h-20 w-full items-center justify-between gap-3 py-4 xl:gap-8">
      {/* Izquierda: Logo */}
      <div className="flex shrink-0 items-center scale-110 origin-left">
        <Logo />
      </div>

      {/* Centro: Píldora y enlaces en escala grande (20px) */}
      <div className="hidden items-center gap-10 lg:flex">
        <Link
          href="/laboratorio"
          className="hidden items-center gap-3 whitespace-nowrap rounded-full 2xl:flex border border-linea bg-marea/90 px-5 py-2.5 text-base font-medium text-bruma transition-colors hover:border-lampara/50 hover:text-espuma"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <span>Probar XAUUSD · NAS100</span>
        </Link>

        <nav aria-label="Principal" className="flex items-center gap-5 xl:gap-9">
          {PUBLIC_NAV.filter((item) => item.href !== current).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap text-base font-semibold xl:text-xl text-espuma/90 transition-colors hover:text-lampara"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="/#como-funciona"
            className="whitespace-nowrap text-base font-semibold xl:text-xl text-espuma/90 transition-colors hover:text-lampara"
          >
            Cómo funciona
          </Link>
        </nav>
      </div>

      {/* Derecha: Idioma + Cuenta + Botón principal grande */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-5">
        <span
          title="Idioma: Español"
          className="hidden items-center gap-2 rounded-full px-3.5 py-2 text-base font-semibold text-espuma/85 xl:inline-flex"
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
          </svg>
          ES
        </span>

        {current !== action.href && (
          <Link
            href={action.href}
            title={action.label}
            className="inline-flex items-center gap-2.5 whitespace-nowrap rounded-control px-4 py-2.5 text-lg font-semibold text-espuma/90 transition-colors hover:bg-marea hover:text-espuma"
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 20a7 7 0 0 1 14 0" />
            </svg>
            <span className="hidden sm:inline">{action.label}</span>
          </Link>
        )}

        {current !== "/laboratorio" && (
          <Link
            href="/laboratorio"
            className={buttonClasses(
              "primary",
              "whitespace-nowrap px-3 py-2 text-base font-bold sm:px-6 sm:py-3 sm:text-lg",
            )}
          >
            Empieza gratis
          </Link>
        )}
      </div>
    </header>
  );
}
