import type { Metadata } from "next";
import { WeeklyReview } from "@/features/bitacora/Journal";

export const metadata: Metadata = { title: "Revisión semanal" };

export default function Page() {
  return <WeeklyReview />;
}
