import type { Metadata } from "next";
import { CourseView } from "@/features/cursos/CourseView";
import { getCourse } from "@/lib/api/courses";

export const metadata: Metadata = { title: "Cursos" };

export default async function Page() {
  return <CourseView course={await getCourse()} />;
}
