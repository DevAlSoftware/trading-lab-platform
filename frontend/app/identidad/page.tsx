import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { StyleGuide } from "@/features/identidad/StyleGuide";

export const metadata: Metadata = { title: "Identidad" };

// Guía de estilo, solo en desarrollo.
export default function Page() {
  if (process.env.NODE_ENV === "production") notFound();
  return <StyleGuide />;
}
