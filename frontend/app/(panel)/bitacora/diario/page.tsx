import type { Metadata } from "next";
import { Journal } from "@/features/bitacora/Journal";

export const metadata: Metadata = { title: "Diario" };

export default function Page() {
  return <Journal />;
}
