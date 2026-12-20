"use client";

import Link from "next/link";
import { Screen } from "@/components/layout/Screen";
import { Card } from "@/components/ui/Card";
import { cn } from "@/components/ui/cn";
import { LockIcon } from "@/components/ui/LockIcon";
import { usePlan } from "@/lib/api/plan";
import { FEATURES, unlockingPlan, type Feature } from "@/lib/plans";

/** Aviso de función bloqueada, con enlace a los planes. */
export function LockNotice({ feature, className }: { feature: Feature; className?: string }) {
  return (
    <Card accent="lampara" className={cn("gap-2", className)}>
      <p className="flex items-center gap-2 font-semibold text-lampara">
        <LockIcon />
        Disponible en {unlockingPlan(feature)?.name}
      </p>
      <p className="text-sm text-bruma">{FEATURES[feature].name}</p>
      <Link href="/planes" className="text-sm font-semibold text-lampara hover:underline">
        Ver planes →
      </Link>
    </Card>
  );
}

/** Sin acceso muestra solo el candado; con vista previa, el candado y el contenido. */
export function PlanGate({
  feature,
  noticeClassName,
  requireFull,
  lockedScreen,
  children,
}: {
  feature: Feature;
  noticeClassName?: string;
  /** La vista previa del plan no muestra el contenido. */
  requireFull?: boolean;
  /** Encabezado cuando la puerta es toda la pantalla y el plan no la abre. */
  lockedScreen?: { eyebrow: string; title: string };
  children: React.ReactNode;
}) {
  const access = usePlan().can(feature);
  if (access === "yes") return children;
  if (access === "no" && lockedScreen) {
    return (
      <Screen {...lockedScreen}>
        <LockNotice feature={feature} />
      </Screen>
    );
  }
  return (
    <>
      <div className={noticeClassName}>
        <LockNotice feature={feature} />
      </div>
      {access === "preview" && !requireFull && children}
    </>
  );
}
