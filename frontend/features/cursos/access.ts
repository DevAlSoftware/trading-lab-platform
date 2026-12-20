import type { Access, Feature } from "@/lib/plans";

// PROVISIONAL: falta definir cuántas son las "primeras lecciones" del plan gratis.
export const FREE_LESSONS = 3;

export const pathFeature = (courseId: string): Feature =>
  courseId === "1" ? "beginnerPath" : "advancedPaths";

/** Cuántas lecciones de la ruta se pueden abrir. */
export function openLessons(courseId: string, access: Access, total: number) {
  if (access === "yes") return total;
  // La vista previa de las demás rutas muestra solo los títulos.
  return courseId === "1" && access === "preview" ? FREE_LESSONS : 0;
}
