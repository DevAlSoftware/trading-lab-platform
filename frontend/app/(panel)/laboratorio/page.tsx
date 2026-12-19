import type { Metadata } from "next";
import { Laboratory } from "@/features/laboratorio/Laboratory";

export const metadata: Metadata = { title: "Laboratorio" };

export default function Page() {
  return <Laboratory />;
}
