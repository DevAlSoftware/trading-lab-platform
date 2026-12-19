import type { Metadata } from "next";
import { ComingSoon } from "@/components/layout/ComingSoon";

export const metadata: Metadata = { title: "El Puerto · Cursos" };

export default function Page() {
  return <ComingSoon title="El Puerto · Cursos" notice="courses" />;
}
