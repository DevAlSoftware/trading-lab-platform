import type { Metadata } from "next";
import { RoutesView } from "@/features/cursos/RoutesView";
import { getCourses } from "@/lib/api/courses";

export const metadata: Metadata = { title: "Aprender" };

export default async function Page() {
  return <RoutesView courses={await getCourses()} />;
}
