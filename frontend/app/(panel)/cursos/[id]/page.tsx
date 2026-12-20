import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseView } from "@/features/cursos/CourseView";
import { getCourses } from "@/lib/api/courses";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

const allLessons = async () => (await getCourses()).flatMap((course) => course.lessons);

export async function generateStaticParams() {
  return (await allLessons()).map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const lesson = (await allLessons()).find((l) => l.id === id);
  return { title: lesson?.title ?? "Cursos" };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!(await allLessons()).some((l) => l.id === id)) notFound();
  return <CourseView courses={await getCourses()} lessonId={id} />;
}
