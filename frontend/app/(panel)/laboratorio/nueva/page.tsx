import type { Metadata } from "next";
import { Suspense } from "react";
import { LaboratoryLoader } from "@/features/laboratorio/LaboratoryLoader";

export const metadata: Metadata = { title: "Nueva prueba" };

export default function Page() {
  return (
    <Suspense>
      <LaboratoryLoader />
    </Suspense>
  );
}
