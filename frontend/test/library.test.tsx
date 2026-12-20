import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Laboratory } from "@/features/laboratorio/Laboratory";
import { SavedResult } from "@/features/laboratorio/SavedTests";
import { Strategies } from "@/features/laboratorio/Strategies";
import { INITIAL_STATE } from "@/features/laboratorio/strategy";
import {
  exportStrategies,
  findStrategy,
  importStrategies,
  KEPT_TESTS,
  saveStrategy,
  saveTest,
} from "@/lib/api/library";
import { EXAMPLE_REPORT } from "@/lib/mocks/backtest";

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
});

const stored = (key: string) => JSON.parse(localStorage.getItem(key) ?? "[]");

describe("estrategias guardadas", () => {
  it("lo exportado se puede volver a importar", () => {
    saveStrategy(INITIAL_STATE, "Espero pocas entradas");
    const file = exportStrategies(stored("faro.strategies"));
    localStorage.clear();
    expect(importStrategies(file)).toBe(1);
    const [saved] = stored("faro.strategies");
    expect(saved.form.name).toBe(INITIAL_STATE.name);
    expect(findStrategy(saved.id)?.hypothesis).toBe("Espero pocas entradas");
  });

  it.each([
    "no es json",
    "null",
    '{"version":1,"strategies":[]}',
    '{"version":1,"strategies":[null]}',
    '{"version":1,"strategies":[{"form":{"name":"x","groups":{}}}]}',
    JSON.stringify({ version: 1, strategies: [{ form: INITIAL_STATE }, { form: {} }] }),
  ])("rechaza un archivo inválido sin guardar nada: %s", (content) => {
    expect(() => importStrategies(content)).toThrow("formato esperado");
    expect(stored("faro.strategies")).toEqual([]);
  });

  it("ignora lo dañado que haya en el navegador", () => {
    localStorage.setItem("faro.strategies", '[null, {"form": 1}]');
    render(<Strategies />);
    expect(screen.getByText("Todavía no has guardado estrategias.")).toBeTruthy();
  });

  it("duplica, compara y elimina con confirmación", () => {
    saveStrategy(INITIAL_STATE, "");
    render(<Strategies />);
    fireEvent.click(screen.getByRole("button", { name: "Duplicar" }));
    screen.getAllByRole("checkbox").forEach((box) => fireEvent.click(box));
    expect(screen.getByRole("table", { name: "Comparación de estrategias" })).toBeTruthy();
    expect(screen.getByRole("note").textContent).toContain("no es asesoría de inversión");

    const [first] = screen.getAllByRole("button", { name: "Eliminar" });
    fireEvent.click(first);
    expect(stored("faro.strategies")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Confirmar eliminación" }));
    expect(stored("faro.strategies")).toHaveLength(1);
  });
});

describe("pruebas guardadas", () => {
  it("una prueba real se guarda con su hipótesis", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(async (url: string) => {
        if (!String(url).endsWith("/backtests/run")) throw new TypeError("sin red");
        return new Response(JSON.stringify({ ...EXAMPLE_REPORT, data_source: "synthetic" }));
      }),
    );
    render(<Laboratory />);
    fireEvent.change(screen.getByLabelText(/Qué esperas/), { target: { value: "Poco cambio" } });
    fireEvent.click(screen.getByRole("button", { name: "Probar estrategia" }));
    expect(await screen.findByText(/quedó guardada/)).toBeTruthy();
    expect(stored("faro.tests")[0].hypothesis).toBe("Poco cambio");
  });

  it("solo conserva las últimas y muestra el resultado con aviso de riesgo", () => {
    let id = "";
    for (let i = 0; i <= KEPT_TESTS; i++) id = saveTest(INITIAL_STATE, "", EXAMPLE_REPORT);
    expect(stored("faro.tests")).toHaveLength(KEPT_TESTS);
    render(<SavedResult id={id} />);
    expect(screen.getByText("Tramo de validación")).toBeTruthy();
    expect(screen.getByRole("note").textContent).toContain("no es asesoría de inversión");
  });

  it("avisa si la prueba no existe", () => {
    render(<SavedResult id="nada" />);
    expect(screen.getByRole("heading", { name: "Prueba no encontrada" })).toBeTruthy();
  });
});
