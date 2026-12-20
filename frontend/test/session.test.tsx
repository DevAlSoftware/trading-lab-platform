import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RolePicker } from "@/features/cuenta/RolePicker";
import { Panel } from "@/features/panel/Panel";
import { getSession, setRole, signIn } from "@/lib/api/session";
import { registerRun } from "@/lib/api/usage";
import { COURSES } from "@/lib/mocks/courses";
import { PANEL_SUMMARY } from "@/lib/mocks/panel";
import { ROLES, type RoleId } from "@/lib/roles";

const router = { replace: vi.fn(), push: vi.fn() };
vi.mock("next/navigation", () => ({ useRouter: () => router }));

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.clearAllMocks();
  vi.useRealTimers();
});

describe("redirección por rol", () => {
  it.each([
    ["explorador", "/aprender"],
    ["estratega", "/laboratorio"],
    ["disciplinado", "/bitacora"],
  ])("%s lleva a %s y queda guardado", (id, href) => {
    signIn("Ana", "ana@ejemplo.test");
    render(<RolePicker />);
    const role = ROLES.find((r) => r.id === id)!;
    const link = screen.getByRole("link", { name: new RegExp(role.title) });
    expect(link.getAttribute("href")).toBe(href);
    link.addEventListener("click", (e) => e.preventDefault());
    fireEvent.click(link);
    expect(getSession()?.role).toBe(id);
  });

  it.each<[RoleId, string]>([
    ["explorador", "/aprender"],
    ["estratega", "/laboratorio"],
    ["disciplinado", "/bitacora"],
  ])("el panel destaca el paso de %s", (id, href) => {
    signIn("Ana", "ana@ejemplo.test");
    setRole(id);
    render(<Panel {...PANEL_SUMMARY} courses={COURSES} events={[]} />);
    const card = screen.getByText("Tu siguiente paso recomendado").closest("div")!.parentElement!;
    expect(card.querySelector("a")?.getAttribute("href")).toBe(href);
  });

  it("sin sesión, el panel manda a /empezar", () => {
    render(<Panel {...PANEL_SUMMARY} courses={COURSES} events={[]} />);
    expect(router.replace).toHaveBeenCalledWith("/empezar");
    expect(screen.queryByRole("heading")).toBeNull();
  });
});

describe("última prueba en Hoy", () => {
  it("no muestra ninguna inventada", () => {
    signIn("Ana", "ana@ejemplo.test");
    render(<Panel {...PANEL_SUMMARY} courses={COURSES} events={[]} />);
    expect(screen.getByText("Todavía no has probado nada")).toBeTruthy();
  });
});

describe("contador de pruebas del plan gratis", () => {
  it("cuenta las de hoy y se reinicia al otro día", () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 1, 10));
    signIn("Ana", "ana@ejemplo.test");
    registerRun();
    registerRun();
    render(<Panel {...PANEL_SUMMARY} courses={COURSES} events={[]} />);
    expect(screen.getByText("pruebas usadas hoy en el Laboratorio")).toBeTruthy();
    expect(document.body.textContent).toContain("2 de [LÍMITE]");

    cleanup();
    vi.setSystemTime(new Date(2026, 0, 2, 10));
    render(<Panel {...PANEL_SUMMARY} courses={COURSES} events={[]} />);
    expect(document.body.textContent).toContain("0 de [LÍMITE]");
  });
});
