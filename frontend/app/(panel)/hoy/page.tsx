import type { Metadata } from "next";
import { Panel } from "@/features/panel/Panel";
import { getCourses } from "@/lib/api/courses";
import { getPanelSummary } from "@/lib/api/panel";

export const metadata: Metadata = { title: "Hoy" };

export default async function Page() {
  return <Panel {...await getPanelSummary()} courses={await getCourses()} />;
}
