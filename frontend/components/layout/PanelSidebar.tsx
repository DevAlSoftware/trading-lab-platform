"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/components/ui/cn";
import { PANEL_NAV } from "@/lib/brand";
import { Logo } from "./Logo";

export function PanelSidebar({ planName = "Gratis" }: { planName?: string }) {
  const pathname = usePathname();

  return (
    <aside className="flex w-full shrink-0 flex-col justify-between border-b border-linea px-5 py-7 lg:w-[270px] lg:border-r lg:border-b-0">
      <div className="flex flex-col gap-6">
        <div className="px-2">
          <Logo />
        </div>

        <nav aria-label="Panel" className="flex flex-col gap-6">
          {PANEL_NAV.map((section) => (
            <div key={section.group} className="flex flex-col gap-1.5">
              <span className="px-3 text-xs font-semibold tracking-wider text-bruma/70 uppercase">
                {section.group}
              </span>
              {section.items.map((item) => {
                const isActive =
                  pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex flex-col rounded-control px-3.5 py-2.5 transition-colors",
                      isActive
                        ? "bg-marea text-espuma"
                        : "text-bruma hover:bg-marea/50 hover:text-espuma",
                    )}
                  >
                    <span className={cn("text-sm", isActive ? "font-semibold" : "font-medium")}>
                      {item.label}
                    </span>
                    <span className="text-xs text-bruma/80">{item.hint}</span>
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </div>

      <div className="mt-6 flex flex-col gap-2 border-t border-linea pt-5">
        <Link
          href="/planes"
          className="flex items-center justify-between rounded-control border border-linea bg-marea/40 px-3.5 py-3 text-sm text-bruma transition-colors hover:border-lampara/50 hover:text-espuma"
        >
          <span>Plan actual</span>
          <span className="font-semibold text-lampara">{planName}</span>
        </Link>
      </div>
    </aside>
  );
}
