import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";
import { cn } from "@/components/ui/cn";
import type { Plan } from "@/lib/api/plans";

export function PlanCard({ plan }: { plan: Plan }) {
  return (
    <article
      className={cn(
        "flex flex-[1_1_300px] flex-col gap-3.5 rounded-card bg-marea p-8",
        plan.recommended ? "border-2 border-lampara" : "border border-linea",
      )}
    >
      {plan.badge && (
        <span className="self-start rounded-full bg-lampara px-3 py-1 text-[13px] font-semibold text-noche">
          {plan.badge}
        </span>
      )}
      <h2 className="text-[28px] font-bold">{plan.name}</h2>
      <p className="text-[15px] text-bruma">{plan.summary}</p>
      <p className="font-title text-4xl font-bold">
        {plan.price}
        {plan.monthly && <span className="text-base text-bruma"> / mes</span>}
      </p>
      <p className="text-[15px] leading-relaxed text-bruma">{plan.includes}</p>
      <Link
        href={plan.cta.href}
        className={buttonClasses(
          plan.recommended ? "primary" : "secondary",
          "mt-auto font-semibold",
        )}
      >
        {plan.cta.label}
      </Link>
    </article>
  );
}
