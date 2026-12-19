import type { Metadata } from "next";
import { WatchTower } from "@/features/avanzado/WatchTower";
import { getPanelSummary } from "@/lib/api/panel";
import { getWatchBoard } from "@/lib/api/watch";

export const metadata: Metadata = { title: "La Vigía" };

export default async function Page() {
  const [board, { limits }] = await Promise.all([getWatchBoard(), getPanelSummary()]);
  return <WatchTower board={board} limits={limits} />;
}
