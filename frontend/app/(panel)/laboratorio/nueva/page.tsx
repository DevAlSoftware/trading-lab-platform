import type { Metadata } from "next";
import { Laboratory } from "@/features/laboratorio/Laboratory";

export const metadata: Metadata = { title: "Nueva prueba" };

export default function Page() {
  return <Laboratory />;
}
