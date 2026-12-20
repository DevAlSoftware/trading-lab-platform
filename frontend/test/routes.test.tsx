import { existsSync } from "node:fs";
import { act, cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RequireSession } from "@/features/cuenta/RequireSession";
import { signIn, signOut } from "@/lib/api/session";
import { ACCOUNT_NAV, APP_NAV, SUB_NAV } from "@/lib/brand";

const router = { replace: vi.fn() };
vi.mock("next/navigation", () => ({ useRouter: () => router }));

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.clearAllMocks();
});

const hrefs = [...APP_NAV, ...ACCOUNT_NAV, ...Object.values(SUB_NAV).flat()].map((i) => i.href);

describe("mapa de rutas", () => {
  it.each([...new Set(hrefs)])("el menú apunta a una página que existe: %s", (href) => {
    const found = [`app${href}`, `app/(panel)${href}`].some((dir) => existsSync(`${dir}/page.tsx`));
    expect(found).toBe(true);
  });
});

describe("zona privada", () => {
  it("sin sesión no muestra el contenido y manda a /empezar", () => {
    render(<RequireSession>privado</RequireSession>);
    expect(screen.queryByText("privado")).toBeNull();
    expect(router.replace).toHaveBeenCalledWith("/empezar");
  });

  it("al cerrar sesión estando adentro, lleva al inicio", () => {
    signIn("Ana", "ana@ejemplo.test");
    render(<RequireSession>privado</RequireSession>);
    act(() => signOut());
    expect(router.replace).toHaveBeenCalledExactlyOnceWith("/");
  });

  it("con sesión muestra el contenido", () => {
    signIn("Ana", "ana@ejemplo.test");
    render(<RequireSession>privado</RequireSession>);
    expect(screen.getByText("privado")).toBeTruthy();
    expect(router.replace).not.toHaveBeenCalled();
  });
});
