import type { Metadata } from "next";
import { Plans } from "@/features/planes/Plans";
import { getPlanCatalog } from "@/lib/api/plans";

export const metadata: Metadata = { title: "Planes" };

export default async function Page() {
  return <Plans {...await getPlanCatalog()} />;
}
