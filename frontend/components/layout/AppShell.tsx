"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/components/ui/cn";
import { LockIcon } from "@/components/ui/LockIcon";
import { usePlan } from "@/lib/api/plan";
import { APP_NAV } from "@/lib/brand";
import { Logo } from "./Logo";
import { UserMenu } from "./UserMenu";

/** Menú lateral en escritorio y barra inferior de cinco pestañas en móvil. */
export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const plan = usePlan();
  const items = APP_NAV.map((item) => ({
    ...item,
    active: pathname === item.href || pathname.startsWith(`${item.href}/`),
  }));

  return (
    <div className="flex min-h-screen w-full flex-col lg:flex-row">
      <a
        href="#contenido"
        className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-30 focus:rounded-control focus:bg-lampara focus:px-4 focus:py-2 focus:text-noche"
      >
        Saltar al contenido
      </a>

      <header className="flex items-center justify-between gap-4 border-b border-linea px-5 py-4 lg:hidden">
        <Logo />
        <UserMenu planName={plan.name} placement="down" />
      </header>

      <aside className="sticky top-0 hidden h-screen w-[270px] shrink-0 flex-col justify-between border-r border-linea px-5 py-7 lg:flex">
        <div className="flex flex-col gap-6">
          <div className="px-2">
            <Logo />
          </div>
          <nav aria-label="Panel" className="flex flex-col gap-1.5">
            {items.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={item.active ? "page" : undefined}
                className={cn(
                  "flex flex-col rounded-control px-3.5 py-2.5 transition-colors",
                  item.active
                    ? "bg-marea text-espuma"
                    : "text-bruma hover:bg-marea/50 hover:text-espuma",
                )}
              >
                <span
                  className={cn(
                    "flex items-center justify-between gap-2 text-sm",
                    item.active ? "font-semibold" : "font-medium",
                  )}
                >
                  {item.label}
                  {"feature" in item && plan.can(item.feature) !== "yes" && (
                    <LockIcon label="Con candado" />
                  )}
                </span>
                <span className="text-xs text-bruma/80">{item.hint}</span>
              </Link>
            ))}
          </nav>
        </div>
        <div className="border-t border-linea pt-5">
          <UserMenu planName={plan.name} placement="up" />
        </div>
      </aside>

      {/* El relleno inferior deja libre el espacio de la barra móvil. */}
      <div id="contenido" tabIndex={-1} className="w-full min-w-0 flex-1 pb-20 lg:pb-0">
        {children}
      </div>

      <nav
        aria-label="Panel móvil"
        className="fixed inset-x-0 bottom-0 z-20 flex gap-1 border-t border-linea bg-noche px-1 pt-1.5 pb-[max(6px,env(safe-area-inset-bottom))] lg:hidden"
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={item.active ? "page" : undefined}
            className={cn(
              "flex min-h-12 min-w-0 flex-1 items-center justify-center rounded-control text-[11px]",
              item.active ? "bg-marea font-semibold text-espuma" : "font-medium text-bruma",
            )}
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
