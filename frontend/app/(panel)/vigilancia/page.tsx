import type { Metadata } from "next";
import { WatchTower } from "@/features/avanzado/WatchTower";
import { PlanGate } from "@/features/planes/PlanGate";

export const metadata: Metadata = { title: "La Vigía" };

export default function Page() {
  return (
    <PlanGate
      feature="watch"
      noticeClassName="px-6 pt-6 lg:px-10"
      lockedScreen={{ eyebrow: "La Vigía", title: "Tus reglas de guardia" }}
    >
      <WatchTower />
    </PlanGate>
  );
}
