import type { Metadata } from "next";
import { Panel } from "@/features/panel/Panel";
import { getCourse } from "@/lib/api/courses";
import { getPanelSummary } from "@/lib/api/panel";

export const metadata: Metadata = { title: "Mi panel" };

export default async function Page() {
  return <Panel {...await getPanelSummary()} course={await getCourse()} />;
}
