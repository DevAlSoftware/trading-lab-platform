import Link from "next/link";
import { cn } from "@/components/ui/cn";
import type { Course } from "@/lib/api/courses";

export function LessonList({
  course,
  currentId,
  completed,
}: {
  course: Course;
  currentId: string;
  completed: string[];
}) {
  const remaining = course.totalLessons - course.lessons.length;
  return (
    <nav
      aria-label="Lecciones"
      className="flex flex-[1_1_300px] flex-col rounded-card border border-linea bg-marea p-6"
    >
      <h2 className="mb-3.5 text-xl font-bold">Lecciones</h2>
      <ol>
        {course.lessons.map((lesson, index) => {
          const done = completed.includes(lesson.id);
          const current = lesson.id === currentId;
          return (
            <li key={lesson.id} className="border-t border-linea">
              <Link
                href={`/cursos/${lesson.id}`}
                aria-current={current ? "page" : undefined}
                className="flex items-center gap-3 py-3 text-[15px]"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-[22px] shrink-0 rounded-full",
                    done && "bg-bahia",
                    !done && current && "border-[3px] border-lampara",
                    !done && !current && "border-2 border-linea",
                  )}
                />
                <span className={cn(current ? "font-semibold" : !done && "text-bruma")}>
                  {index + 1}. {lesson.title}
                </span>
                {done && <span className="sr-only">(hecha)</span>}
              </Link>
            </li>
          );
        })}
      </ol>
      {remaining > 0 && (
        <p className="border-t border-linea pt-2.5 text-sm text-bruma">
          + {remaining} lecciones más · [DEFINIR cuáles son gratis]
        </p>
      )}
    </nav>
  );
}
