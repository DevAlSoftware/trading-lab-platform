import type { Metadata } from "next";
import { SignIn } from "@/features/cuenta/SignIn";

export const metadata: Metadata = { title: "Entrar" };

export default function Page() {
  return <SignIn />;
}
