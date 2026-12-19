import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { CourseView } from "@/features/cursos/CourseView";
import { COURSE } from "@/lib/mocks/courses";

afterEach(() => {
  cleanup();
  localStorage.clear();
});

describe("cursos", () => {
  it("abre la primera lección pendiente y muestra el aviso de riesgo", () => {
    render(<CourseView course={COURSE} />);
    expect(screen.getByRole("heading", { name: /^Lección 3:/ })).toBeTruthy();
    expect(screen.getByRole("note").textContent).toContain("No es asesoría de inversión");
  });

  it("en /cursos, marcar como hecha no salta de lección", () => {
    render(<CourseView course={COURSE} />);
    fireEvent.click(screen.getByRole("button", { name: "Marcar como hecha" }));
    expect(screen.getByRole("heading", { name: /^Lección 3:/ })).toBeTruthy();
    expect(screen.getByRole("button", { name: "Hecha ✓" })).toBeTruthy();
  });

  it("marcar como hecha se recuerda", () => {
    render(<CourseView course={COURSE} lessonId="4" />);
    fireEvent.click(screen.getByRole("button", { name: "Marcar como hecha" }));
    cleanup();
    render(<CourseView course={COURSE} lessonId="4" />);
    expect(screen.getByRole("button", { name: "Hecha ✓" })).toBeTruthy();
  });
});
