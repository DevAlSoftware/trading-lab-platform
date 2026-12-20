"use client";

import Link from "next/link";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { lessonDuration, type Course } from "@/lib/api/courses";
import { LockNotice } from "@/features/planes/PlanGate";
import { usePlan } from "@/lib/api/plan";
import { toggleLesson, useCompletedLessons } from "@/lib/api/progress";
import { useSession } from "@/lib/api/session";
import { findRole } from "@/lib/roles";
import { openLessons, pathFeature } from "./access";
import { CourseTabs } from "./CourseTabs";
import { LessonList } from "./LessonList";

export function CourseView({ courses, lessonId }: { courses: Course[]; lessonId: string }) {
  const completed = useCompletedLessons();
  const recommendedId = findRole(useSession()?.role)?.courseId;
  const plan = usePlan();
  const course = courses.find((c) => c.lessons.some((l) => l.id === lessonId)) ?? courses[0];
  const lesson = course.lessons.find((l) => l.id === lessonId) ?? course.lessons[0];
  const open = openLessons(course.id, plan.can(pathFeature(course.id)), course.lessons.length);
  const index = course.lessons.indexOf(lesson);
  const number = index + 1;
  const doneCount = course.lessons.filter((l) => completed.includes(l.id)).length;
  const done = completed.includes(lesson.id);
  const locked = index >= open;

  const prevLesson = index > 0 ? course.lessons[index - 1] : null;
  const nextLesson = index < course.lessons.length - 1 ? course.lessons[index + 1] : null;

  return (
    <main className="flex min-h-full flex-col gap-7 px-6 py-8 lg:px-10">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-linea pb-5">
        <div className="flex flex-col gap-1.5">
          <Eyebrow>El Puerto · Formación</Eyebrow>
          <h1 className="text-3xl font-bold lg:text-[36px]">Ruta: {course.title}</h1>
          <p className="text-base text-bruma">
            Texto primero; los videos de Mara se van sumando lección por lección.
          </p>
        </div>
        <span className="text-sm font-medium text-bruma">
          Progreso: <strong className="text-espuma">{doneCount}</strong> de {course.lessons.length}{" "}
          lecciones
        </span>
      </header>

      <CourseTabs
        courses={courses}
        currentId={course.id}
        recommendedId={recommendedId}
        completed={completed}
      />

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-8">
          {locked ? (
            <>
              <h2 className="text-xl font-bold">
                Lección {number}: {lesson.title}
              </h2>
              <LockNotice feature={pathFeature(course.id)} />
            </>
          ) : (
            <>
              <div className="flex aspect-video flex-col items-center justify-center gap-3 rounded-card border border-linea bg-marea p-6 text-center">
                <span className="flex size-16 items-center justify-center rounded-full bg-lampara">
                  <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M8 5 L19 12 L8 19 Z" className="fill-noche" />
                  </svg>
                </span>
                <h2 className="text-xl font-bold lg:text-[22px]">
                  Lección {number}: {lesson.title}
                </h2>
                <p className="text-sm text-bruma">
                  Aquí va el video animado de Mara (pendiente de producir) ·{" "}
                  {lessonDuration(lesson)}
                </p>
              </div>

              <Card className="flex flex-col gap-4 p-6">
                <div className="flex flex-col gap-1.5">
                  <Eyebrow>Resumen de la lección</Eyebrow>
                  <h2 className="text-xl font-bold">Lo que vas a llevarte</h2>
                  <p className="leading-relaxed text-bruma">
                    {lesson.takeaway ??
                      "El texto de esta lección está pendiente de escribir y revisar."}
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Eyebrow>Ejercicio</Eyebrow>
                  <p className="leading-relaxed text-bruma">
                    {lesson.exercise ?? "El ejercicio está pendiente de escribir y revisar."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-linea pt-4">
                  <div className="flex flex-wrap gap-3">
                    {lesson.practice === "laboratorio" && (
                      <Link href="/laboratorio/nueva" className={buttonClasses("primary")}>
                        Practicar en el Laboratorio
                      </Link>
                    )}
                    {lesson.practice === "bitacora" && (
                      <Link href="/bitacora" className={buttonClasses("primary")}>
                        Practicar en la Bitácora
                      </Link>
                    )}
                    <Button
                      variant="secondary"
                      aria-pressed={done}
                      onClick={() => toggleLesson(lesson.id)}
                    >
                      {done ? "Hecha ✓" : "Marcar como hecha"}
                    </Button>
                  </div>

                  <div className="flex items-center gap-2 text-sm">
                    {prevLesson && (
                      <Link
                        href={`/aprender/leccion/${prevLesson.id}`}
                        className="rounded-control border border-linea px-3 py-2 text-bruma hover:text-espuma"
                      >
                        ← Anterior
                      </Link>
                    )}
                    {nextLesson && (
                      <Link
                        href={`/aprender/leccion/${nextLesson.id}`}
                        className="rounded-control border border-linea px-3 py-2 text-bruma hover:text-espuma"
                      >
                        Siguiente →
                      </Link>
                    )}
                  </div>
                </div>
              </Card>
            </>
          )}
        </div>

        <div className="lg:col-span-4">
          <LessonList course={course} currentId={lesson.id} completed={completed} open={open} />
        </div>
      </div>

      <Card className="flex flex-col gap-2 p-6">
        <Eyebrow>Recursos descargables</Eyebrow>
        <h2 className="text-lg font-bold">Plantillas de Excel</h2>
        <p className="text-sm text-bruma">
          Plan de trading, registro de operaciones y seguimiento de progreso para descargar.
        </p>
        <Link
          href="/aprender/plantillas"
          className="mt-auto pt-2 text-sm font-semibold text-lampara hover:underline"
        >
          Ver las plantillas →
        </Link>
      </Card>

      <div className="mt-auto pt-2">
        <RiskNotice variant="courses" />
      </div>
    </main>
  );
}
