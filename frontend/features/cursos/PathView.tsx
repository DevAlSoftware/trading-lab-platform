"use client";

import { Screen } from "@/components/layout/Screen";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { LockNotice } from "@/features/planes/PlanGate";
import { usePlan } from "@/lib/api/plan";
import type { Course } from "@/lib/api/courses";
import { useCompletedLessons } from "@/lib/api/progress";
import { openLessons, pathFeature } from "./access";
import { LessonList } from "./LessonList";

export function PathView({ course }: { course: Course }) {
  const completed = useCompletedLessons();
  const access = usePlan().can(pathFeature(course.id));
  const open = openLessons(course.id, access, course.lessons.length);
  const next = course.lessons.slice(0, open).find((l) => !completed.includes(l.id));

  return (
    <Screen eyebrow={`Ruta ${course.id} · ${course.level}`} title={course.title}>
      {open < course.lessons.length && <LockNotice feature={pathFeature(course.id)} />}
      <LessonList course={course} currentId={next?.id} completed={completed} open={open} />
      <RiskNotice variant="courses" />
    </Screen>
  );
}
