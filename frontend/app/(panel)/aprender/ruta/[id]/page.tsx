import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PathView } from "@/features/cursos/PathView";
import { getCourses } from "@/lib/api/courses";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;

export const generateStaticParams = async () => (await getCourses()).map(({ id }) => ({ id }));

const findCourse = async (params: Props["params"]) => {
  const { id } = await params;
  return (await getCourses()).find((course) => course.id === id);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await findCourse(params))?.title ?? "Aprender" };
}

export default async function Page({ params }: Props) {
  const course = await findCourse(params);
  if (!course) notFound();
  return <PathView course={course} />;
}
