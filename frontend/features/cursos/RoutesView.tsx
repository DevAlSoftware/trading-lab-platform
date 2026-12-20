"use client";

import { Screen } from "@/components/layout/Screen";
import { RiskNotice } from "@/components/ui/RiskNotice";
import type { Course } from "@/lib/api/courses";
import { useCompletedLessons } from "@/lib/api/progress";
import { useSession } from "@/lib/api/session";
import { findRole } from "@/lib/roles";
import { CourseTabs } from "./CourseTabs";

export function RoutesView({ courses }: { courses: Course[] }) {
  const completed = useCompletedLessons();
  const recommendedId = findRole(useSession()?.role)?.courseId;

  return (
    <Screen eyebrow="El Puerto · Formación" title="Rutas de aprendizaje">
      <CourseTabs courses={courses} recommendedId={recommendedId} completed={completed} />
      <RiskNotice variant="courses" />
    </Screen>
  );
}
