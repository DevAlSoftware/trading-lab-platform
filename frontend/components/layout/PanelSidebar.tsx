"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/components/ui/cn";
import { PANEL_NAV } from "@/lib/brand";
import { Logo } from "./Logo";

const LINK = "rounded-control px-3.5 py-3";

export function PanelSidebar({ planName = "Gratis" }: { planName?: string }) {
  const pathname = usePathname();
  // Panel y La Torre comparten ruta: solo se marca el primero.
  const current = PANEL_NAV.findIndex(
    (item) => pathname === item.href || pathname.startsWith(`${item.href}/`),
  );

  return (
    <aside className="flex w-full shrink-0 flex-col gap-1.5 border-b border-linea px-5 py-7 lg:w-[250px] lg:border-r lg:border-b-0">
      <div className="mb-5">
        <Logo />
      </div>
      <nav aria-label="Panel" className="flex flex-col gap-1.5">
        {PANEL_NAV.map((item, index) => (
          <Link
            key={item.label}
            href={item.href}
            aria-current={index === current ? "page" : undefined}
            className={cn(
              LINK,
              index === current
                ? "bg-marea font-semibold text-espuma"
                : "text-bruma hover:text-espuma",
            )}
          >
            {item.label}
          </Link>
        ))}
        <Link
          href="/planes"
          className={cn(LINK, "mt-5 border border-linea text-bruma hover:text-espuma")}
        >
          Mi plan: {planName}
        </Link>
      </nav>
    </aside>
  );
}
