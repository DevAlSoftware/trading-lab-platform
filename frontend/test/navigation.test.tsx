import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppShell } from "@/components/layout/AppShell";
import { getSession, signIn } from "@/lib/api/session";

const router = { push: vi.fn(), replace: vi.fn() };
let pathname = "/hoy";
vi.mock("next/navigation", () => ({ usePathname: () => pathname, useRouter: () => router }));

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.clearAllMocks();
});

const shell = (path: string) => {
  pathname = path;
  render(<AppShell>contenido</AppShell>);
};

describe("menú principal", () => {
  it.each(["Panel", "Panel móvil"])("%s tiene las cinco entradas", (name) => {
    shell("/hoy");
    const links = within(screen.getByRole("navigation", { name })).getAllByRole("link");
    expect(links.map((l) => l.getAttribute("href"))).toEqual([
      "/hoy",
      "/aprender",
      "/laboratorio",
      "/vigilancia",
      "/bitacora",
    ]);
  });

  it("marca activa la entrada también en sus subrutas", () => {
    shell("/aprender/leccion/3");
    const current = screen.getAllByRole("link", { current: "page" });
    expect(current.map((l) => l.getAttribute("href"))).toEqual(["/aprender", "/aprender"]);
  });

  it("salir cierra la sesión y vuelve al inicio", () => {
    signIn("Ana", "ana@ejemplo.test");
    shell("/hoy");
    fireEvent.click(screen.getAllByText("Salir")[0]);
    expect(router.push).toHaveBeenCalledWith("/");
    expect(getSession()).toBeNull();
  });

  it("sin sesión ofrece entrar", () => {
    shell("/laboratorio");
    expect(screen.queryByText("Salir")).toBeNull();
    expect(screen.getAllByRole("link", { name: "Entrar", hidden: true }).length).toBeGreaterThan(0);
  });
});
