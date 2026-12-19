import type { Metadata } from "next";
import { RolePicker } from "@/features/cuenta/RolePicker";

export const metadata: Metadata = { title: "Elegir camino" };

export default function Page() {
  return <RolePicker />;
}
