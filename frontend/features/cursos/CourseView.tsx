"use client";

import Link from "next/link";
import { useState } from "react";
import { Button, buttonClasses } from "@/components/ui/Button";
import { Card, Eyebrow } from "@/components/ui/Card";
import { RiskNotice } from "@/components/ui/RiskNotice";
import type { Course } from "@/lib/api/courses";
import { toggleLesson, useCompletedLessons } from "@/lib/api/progress";
import { LessonList } from "./LessonList";

export function CourseView({ course, lessonId }: { course: Course; lessonId?: string }) {
  const completed = useCompletedLessons();
  // Al marcarla, la lección queda abierta en vez de saltar a la siguiente.
  const [pinned, setPinned] = useState<string>();
  const openId = lessonId ?? pinned;
  // Sin lección elegida se abre la primera pendiente.
  const lesson =
    course.lessons.find((l) => l.id === openId) ??
    course.lessons.find((l) => !completed.includes(l.id)) ??
    course.lessons[0];
  const number = course.lessons.indexOf(lesson) + 1;
  const done = completed.includes(lesson.id);

  return (
    <main className="flex min-h-full flex-col gap-7 px-6 py-9 lg:px-10">
      <div className="flex flex-col gap-2">
        <Eyebrow>El Puerto</Eyebrow>
        <h1 className="text-[40px] leading-tight font-bold">Curso: {course.title}</h1>
        <p className="text-[17px] text-bruma">
          Texto primero; los videos de Mara se van sumando lección por lección.
        </p>
      </div>

      <div className="flex flex-wrap items-start gap-5">
        <div className="flex flex-[2_1_420px] flex-col gap-4">
          <div className="flex aspect-video flex-col items-center justify-center gap-3 rounded-card border border-linea bg-marea p-6 text-center">
            <span className="flex size-16 items-center justify-center rounded-full bg-lampara">
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M8 5 L19 12 L8 19 Z" className="fill-noche" />
              </svg>
            </span>
            <h2 className="text-[22px] font-bold">
              Lección {number}: {lesson.title}
            </h2>
            <p className="text-sm text-bruma">
              Aquí va el video animado de Mara (pendiente de producir)
            </p>
          </div>
          <Card className="p-6">
            <h2 className="text-xl font-bold">Lo que vas a llevarte</h2>
            <p className="leading-relaxed text-bruma">
              {lesson.takeaway ?? "El texto de esta lección está pendiente de escribir y revisar."}
            </p>
            <div className="mt-1.5 flex flex-wrap gap-3">
              <Link href="/laboratorio" className={buttonClasses()}>
                Practicar en el Laboratorio
              </Link>
              <Button
                variant="secondary"
                aria-pressed={done}
                onClick={() => {
                  setPinned(lesson.id);
                  toggleLesson(lesson.id);
                }}
              >
                {done ? "Hecha ✓" : "Marcar como hecha"}
              </Button>
            </div>
          </Card>
        </div>
        <LessonList course={course} currentId={lesson.id} completed={completed} />
      </div>

      <div className="flex flex-wrap gap-5">
        <Card className="flex-[1_1_300px] gap-2 p-6">
          <h2 className="text-lg font-bold">Otros cursos</h2>
          <p className="text-[15px] text-bruma">{course.upcoming.join(" · ")}</p>
          <span className="text-[13px] text-bahia">Próximamente</span>
        </Card>
        <Card className="flex-[1_1_300px] gap-2 p-6">
          <h2 className="text-lg font-bold">Plantillas de Excel</h2>
          <p className="text-[15px] text-bruma">
            Plan de trading, registro de operaciones y seguimiento de progreso para descargar.
          </p>
          <Link href="/planes" className="font-semibold text-lampara">
            Ver qué plan las incluye →
          </Link>
        </Card>
      </div>

      <div className="mt-auto">
        <RiskNotice variant="courses" />
      </div>
    </main>
  );
}
