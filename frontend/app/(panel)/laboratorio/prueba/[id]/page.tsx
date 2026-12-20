import type { Metadata } from "next";
import { SavedResult } from "@/features/laboratorio/SavedTests";

export const metadata: Metadata = { title: "Resultado" };

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  return <SavedResult id={(await params).id} />;
}
