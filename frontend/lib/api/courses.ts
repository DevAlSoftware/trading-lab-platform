import { COURSES } from "@/lib/mocks/courses";

export interface Lesson {
  id: string;
  title: string;
  takeaway?: string;
}

export interface Course {
  id: string;
  title: string;
  level: string;
  lessons: Lesson[];
}

// Simulado.
export async function getCourses(): Promise<Course[]> {
  return COURSES;
}
