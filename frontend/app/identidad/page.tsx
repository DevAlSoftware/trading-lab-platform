import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StyleGuide } from "@/features/identidad/StyleGuide";

export const metadata: Metadata = { title: "Identidad" };

// Guía de estilo: solo existe en desarrollo (brief §2).
export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return <StyleGuide />;
}
