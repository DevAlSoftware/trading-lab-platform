import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { PUBLIC_NAV } from "@/lib/brand";
import { Logo } from "./Logo";

export function PublicNav({
  action = { href: "/entrar", label: "Entrar" },
  current,
}: {
  /** Ruta actual: no se repite en el menú. */
  current?: string;
  action?: { href: string; label: string };
}) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-4 py-6">
      <Logo />
      <nav aria-label="Principal" className="flex flex-wrap items-center gap-6">
        {PUBLIC_NAV.filter((item) => item.href !== current).map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="text-sm font-medium text-bruma hover:text-espuma"
          >
            {item.label}
          </Link>
        ))}
        <div className="flex items-center gap-3">
          {current !== "/laboratorio" && (
            <Link href="/laboratorio" className={buttonClasses("primary", "px-4 py-2 text-sm")}>
              Probar gratis
            </Link>
          )}
          <Link href={action.href} className={buttonClasses("secondary", "px-4 py-2 text-sm")}>
            {action.label}
          </Link>
        </div>
      </nav>
    </header>
  );
}
