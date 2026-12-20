import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { CourseView } from "@/features/cursos/CourseView";
import { signIn, setRole } from "@/lib/api/session";
import { COURSES } from "@/lib/mocks/courses";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe("cursos", () => {
  it("abre la primera lección pendiente y muestra el aviso de riesgo", () => {
    render(<CourseView courses={COURSES} />);
    expect(screen.getByRole("heading", { name: /^Lección 3:/ })).toBeTruthy();
    expect(screen.getByRole("note").textContent).toContain("No es asesoría de inversión");
  });

  it("en /aprender, marcar como hecha no salta de lección", () => {
    render(<CourseView courses={COURSES} />);
    fireEvent.click(screen.getByRole("button", { name: "Marcar como hecha" }));
    expect(screen.getByRole("heading", { name: /^Lección 3:/ })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Hecha ✓" })).toBeTruthy();
  });

  it("hay cuatro cursos de seis lecciones con ids únicos", () => {
    expect(COURSES.map((c) => c.lessons.length)).toEqual([6, 6, 6, 6]);
    expect(new Set(COURSES.flatMap((c) => c.lessons.map((l) => l.id))).size).toBe(24);
  });

  it("cada lección abre su curso y no salta a otro con Anterior / Siguiente", () => {
    render(<CourseView courses={COURSES} lessonId="indicadores-1" />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(COURSES[1].title);
    expect(screen.queryByRole("link", { name: "← Anterior" })).toBeNull();
    const next = screen.getByRole("link", { name: "Siguiente →" });
    expect(next.getAttribute("href")).toBe("/aprender/leccion/indicadores-2");
  });

  it("en /aprender se abre el curso del perfil", () => {
    signIn("Ana", "ana@ejemplo.test");
    setRole("disciplinado");
    render(<CourseView courses={COURSES} />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toContain(COURSES[3].title);
  });

  it("marcar como hecha se recuerda", () => {
    render(<CourseView courses={COURSES} lessonId="4" />);
    fireEvent.click(screen.getByRole("button", { name: "Marcar como hecha" }));
    cleanup();
    render(<CourseView courses={COURSES} lessonId="4" />);
    expect(screen.getByRole("button", { name: "Hecha ✓" })).toBeTruthy();
  });
});
