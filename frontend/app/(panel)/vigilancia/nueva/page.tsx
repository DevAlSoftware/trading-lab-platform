import type { Metadata } from "next";
import { NewWatch } from "@/features/avanzado/NewWatch";

export const metadata: Metadata = { title: "Nueva vigilia" };

export default function Page() {
  return <NewWatch />;
}
