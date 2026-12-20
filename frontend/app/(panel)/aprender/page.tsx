import type { Metadata } from "next";
import { CourseView } from "@/features/cursos/CourseView";
import { getCourses } from "@/lib/api/courses";

export const metadata: Metadata = { title: "Cursos" };

export default async function Page() {
  return <CourseView courses={await getCourses()} />;
}
