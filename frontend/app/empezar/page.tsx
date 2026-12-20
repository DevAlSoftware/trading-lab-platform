import type { Metadata } from "next";
import { SignIn } from "@/features/cuenta/SignIn";

export const metadata: Metadata = { title: "Empezar" };

export default function Page() {
  return <SignIn />;
}
