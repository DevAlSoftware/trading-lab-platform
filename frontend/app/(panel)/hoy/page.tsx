import type { Metadata } from "next";
import { Panel } from "@/features/panel/Panel";
import { getCalendar } from "@/lib/api/calendar";
import { getCourses } from "@/lib/api/courses";
import { getPanelSummary } from "@/lib/api/panel";

export const metadata: Metadata = { title: "Hoy" };

export default async function Page() {
  return (
    <Panel {...await getPanelSummary()} courses={await getCourses()} events={await getCalendar()} />
  );
}
