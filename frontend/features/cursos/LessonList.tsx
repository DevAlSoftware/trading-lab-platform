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
  const done = course.lessons.filter((l) => completed.includes(l.id)).length;

  return (
    <nav
      aria-label="Lecciones"
      className="flex flex-col gap-3 rounded-card border border-linea bg-marea p-5"
    >
      <div className="flex items-center justify-between px-1">
        <h2 className="text-lg font-bold">Contenido del curso</h2>
        <span className="text-xs text-bruma">
          {done}/{course.lessons.length}
        </span>
      </div>

      <ol className="flex flex-col gap-1">
        {course.lessons.map((lesson, index) => {
          const done = completed.includes(lesson.id);
          const current = lesson.id === currentId;
          return (
            <li key={lesson.id}>
              <Link
                href={`/aprender/leccion/${lesson.id}`}
                aria-current={current ? "page" : undefined}
                className={cn(
                  "flex items-center gap-3 rounded-control px-3 py-2.5 text-sm transition-colors",
                  current
                    ? "bg-noche/80 font-semibold text-espuma"
                    : "text-bruma hover:bg-noche/40 hover:text-espuma",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-5 shrink-0 rounded-full",
                    done && "bg-bahia",
                    !done && current && "border-[3px] border-lampara",
                    !done && !current && "border-2 border-linea",
                  )}
                />
                <span>
                  {index + 1}. {lesson.title}
                </span>
                {done && <span className="sr-only">(completada)</span>}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
