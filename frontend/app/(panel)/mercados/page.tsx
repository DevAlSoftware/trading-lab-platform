import type { Metadata } from "next";
import { Markets } from "@/features/laboratorio/Markets";

export const metadata: Metadata = { title: "Mercados" };

export default function Page() {
  return <Markets />;
}
