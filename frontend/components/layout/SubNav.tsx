"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import { SUB_NAV } from "@/lib/brand";

/** Pantallas de una sección del menú. */
export function SubNav({ section }: { section: keyof typeof SUB_NAV }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Sección" className="flex flex-wrap gap-2 px-6 pt-6 lg:px-10">
      {SUB_NAV[section].map((item) => (
        <Link
          key={item.href}
          href={item.href}
          aria-current={pathname === item.href ? "page" : undefined}
          className={buttonClasses(
            "secondary",
            cn("px-4 py-2 text-sm", pathname === item.href && "border-lampara bg-marea"),
          )}
        >
          {item.label}
        </Link>
      ))}
    </nav>
  );
}
