import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { CourseView } from "@/features/cursos/CourseView";
import { PathView } from "@/features/cursos/PathView";
import { RoutesView } from "@/features/cursos/RoutesView";
import { setPlan } from "@/lib/api/plan";
import type { PlanId } from "@/lib/plans";
import { signIn, setRole } from "@/lib/api/session";
import { COURSES } from "@/lib/mocks/courses";

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllEnvs();
});

const dev = (plan: PlanId) => {
  vi.stubEnv("NODE_ENV", "development");
  setPlan(plan);
};
const view = (id: string) => render(<CourseView courses={COURSES} lessonId={id} />);
const mark = () => screen.getByRole("button", { name: "Marcar como hecha" });

describe("rutas y lecciones", () => {
  it("son las cuatro rutas del documento, con ids de lección únicos", () => {
    expect(COURSES.map((c) => c.lessons.length)).toEqual([9, 6, 5, 4]);
    expect(new Set(COURSES.flatMap((c) => c.lessons.map((l) => l.id))).size).toBe(24);
  });

  it("la lista de rutas enlaza a cada camino y recomienda la del perfil", () => {
    signIn("Ana", "ana@ejemplo.test");
    setRole("disciplinado");
    render(<RoutesView courses={COURSES} />);
    const links = screen.getAllByRole("link");
    expect(links.map((l) => l.getAttribute("href"))).toEqual(
      ["1", "2", "3", "4"].map((id) => `/aprender/ruta/${id}`),
    );
    expect(links[2].textContent).toContain("Recomendado para ti");
  });

  it("una lección muestra resumen, ejercicio, práctica y aviso de riesgo", () => {
    dev("navegante");
    view("3");
    expect(screen.getByRole("heading", { name: /^Lección 5:/ })).toBeTruthy();
    expect(screen.getByText("Ejercicio")).toBeTruthy();
    const practice = screen.getByRole("link", { name: "Practicar en el Laboratorio" });
    expect(practice.getAttribute("href")).toBe("/laboratorio/nueva");
    expect(screen.getByRole("note").textContent).toContain("No es asesoría de inversión");
  });

  it("marcar como hecha se recuerda", () => {
    view("2");
    fireEvent.click(mark());
    cleanup();
    view("2");
    expect(screen.getByRole("button", { name: "Hecha ✓" })).toBeTruthy();
  });

  it("Anterior y Siguiente no salen de la ruta", () => {
    dev("navegante");
    view("backtesting-1");
    expect(screen.queryByRole("link", { name: "← Anterior" })).toBeNull();
    const next = screen.getByRole("link", { name: "Siguiente →" });
    expect(next.getAttribute("href")).toBe("/aprender/leccion/p2-2");
  });
});

describe("lecciones según el plan", () => {
  it("gratis: abre las primeras de Principiante y bloquea las siguientes", () => {
    view("2");
    expect(mark()).toBeTruthy();
    cleanup();
    view("indicadores-1");
    expect(screen.queryByRole("button", { name: "Marcar como hecha" })).toBeNull();
    expect(screen.getByText("Disponible en Navegante")).toBeTruthy();
  });

  it("gratis: las demás rutas solo muestran los títulos", () => {
    render(<PathView course={COURSES[1]} />);
    expect(screen.getAllByRole("img", { name: "Con candado" })).toHaveLength(6);
  });

  it("con plan de pago no hay candados", () => {
    dev("navegante");
    render(<PathView course={COURSES[1]} />);
    expect(screen.queryByRole("img", { name: "Con candado" })).toBeNull();
    expect(screen.queryByText(/Disponible en/)).toBeNull();
  });
});
