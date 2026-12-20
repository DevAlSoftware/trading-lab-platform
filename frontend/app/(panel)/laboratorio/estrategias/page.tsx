import type { Metadata } from "next";
import { Strategies } from "@/features/laboratorio/Strategies";

export const metadata: Metadata = { title: "Mis estrategias" };

export default function Page() {
  return <Strategies />;
}
