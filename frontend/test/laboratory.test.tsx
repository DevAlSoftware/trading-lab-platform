import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Laboratory } from "@/features/laboratorio/Laboratory";

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});

const run = () => fireEvent.click(screen.getByRole("button", { name: "Probar estrategia" }));

describe("laboratorio", () => {
  it("sin backend muestra datos de ejemplo, con aviso y sin gastar una prueba", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new TypeError("sin red")));
    render(<Laboratory />);
    run();
    expect(await screen.findByText("Datos de ejemplo.")).toBeTruthy();
    expect(screen.getByRole("note").textContent).toContain("no es asesoría de inversión");
    expect(screen.getByText("Tramo de validación")).toBeTruthy();
    expect(screen.getByText("Mara avisa:")).toBeTruthy();
    expect(localStorage.getItem("faro.runs")).toBeNull();

    fireEvent.click(screen.getByRole("button", { name: "H4" }));
    expect(screen.getByText(/de la versión anterior/)).toBeTruthy();
  });

  it("un error de validación se muestra y no se reemplaza por el ejemplo", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async () => new Response(JSON.stringify({ detail: "Falta algo." }), { status: 422 })),
    );
    render(<Laboratory />);
    run();
    expect((await screen.findByRole("alert")).textContent).toBe("Falta algo.");
    expect(screen.queryByText("Datos de ejemplo.")).toBeNull();
  });
});
