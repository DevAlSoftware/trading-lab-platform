import type { Metadata } from "next";
import { MyPlan } from "@/features/planes/MyPlan";

export const metadata: Metadata = { title: "Mi plan" };

export default function Page() {
  return <MyPlan />;
}
