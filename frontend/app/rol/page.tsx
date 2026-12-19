import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/ComingSoon";

export const metadata: Metadata = { title: "Elegir camino" };

export default function Page() {
  return <ComingSoon title="Elegir camino" />;
}
