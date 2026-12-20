import type { Metadata } from "next";
import { Plans } from "@/features/planes/Plans";

export const metadata: Metadata = { title: "Planes" };

export default function Page() {
  return <Plans />;
}
