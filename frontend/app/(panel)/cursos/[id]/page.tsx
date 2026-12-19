import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CourseView } from "@/features/cursos/CourseView";
import { getCourse } from "@/lib/api/courses";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getCourse()).lessons.map(({ id }) => ({ id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const lesson = (await getCourse()).lessons.find((l) => l.id === id);
  return { title: lesson?.title ?? "Cursos" };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  const course = await getCourse();
  if (!course.lessons.some((l) => l.id === id)) notFound();
  return <CourseView course={course} lessonId={id} />;
}
