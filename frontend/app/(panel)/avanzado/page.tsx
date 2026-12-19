import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/ComingSoon";

export const metadata: Metadata = { title: "La Vigía · Avanzado" };

export default function Page() {
  return <ComingSoon title="La Vigía · Avanzado" notice="watch" />;
}
