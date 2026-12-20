import type { Metadata } from "next";
import { WatchTower } from "@/features/avanzado/WatchTower";
import { PlanGate } from "@/features/planes/PlanGate";
import { getPanelSummary } from "@/lib/api/panel";
import { getWatchBoard } from "@/lib/api/watch";

export const metadata: Metadata = { title: "La Vigía" };

export default async function Page() {
  const [board, { limits }] = await Promise.all([getWatchBoard(), getPanelSummary()]);
  return (
    <PlanGate feature="watch" noticeClassName="px-6 pt-6 lg:px-10">
      <WatchTower board={board} limits={limits} />
    </PlanGate>
  );
}
