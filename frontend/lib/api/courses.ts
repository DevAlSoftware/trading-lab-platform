import { COURSE } from "@/lib/mocks/courses";

export interface Lesson {
  id: string;
  title: string;
  takeaway?: string;
}

export interface Course {
  title: string;
  totalLessons: number;
  lessons: Lesson[];
  upcoming: string[];
}

// Simulado.
export async function getCourse(): Promise<Course> {
  return COURSE;
}
