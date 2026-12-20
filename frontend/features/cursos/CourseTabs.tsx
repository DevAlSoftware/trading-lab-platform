import Link from "next/link";
import { cn } from "@/components/ui/cn";
import type { Course } from "@/lib/api/courses";

export function CourseTabs({
  courses,
  currentId,
  recommendedId,
  completed,
}: {
  courses: Course[];
  currentId?: string;
  recommendedId?: string;
  completed: string[];
}) {
  return (
    <nav aria-label="Rutas">
      <ol className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {courses.map((course) => {
          const done = course.lessons.filter((l) => completed.includes(l.id)).length;
          const current = course.id === currentId;
          return (
            <li key={course.id}>
              <Link
                href={`/aprender/ruta/${course.id}`}
                aria-current={current ? "true" : undefined}
                className={cn(
                  "flex h-full flex-col gap-1.5 rounded-card border bg-marea p-4 transition-colors",
                  current ? "border-lampara" : "border-linea hover:border-lampara/50",
                )}
              >
                <span className="text-xs font-semibold text-bahia">
                  Ruta {course.id} · {course.level}
                </span>
                <span className="font-title leading-snug font-bold">{course.title}</span>
                <span className="mt-auto pt-1 text-xs text-bruma">
                  {done} de {course.lessons.length} lecciones
                </span>
                {course.id === recommendedId && (
                  <span className="text-xs font-semibold text-lampara">Recomendado para ti</span>
                )}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
