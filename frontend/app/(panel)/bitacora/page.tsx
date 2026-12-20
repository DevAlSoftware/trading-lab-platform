import type { Metadata } from "next";
import { Today } from "@/features/bitacora/Today";

export const metadata: Metadata = { title: "Bitácora" };

export default function Page() {
  return <Today />;
}
