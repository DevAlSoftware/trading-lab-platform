import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { NewWatch } from "@/features/avanzado/NewWatch";
import { WatchTower } from "@/features/avanzado/WatchTower";
import { INITIAL_STATE } from "@/features/laboratorio/strategy";
import { addEntry } from "@/lib/api/discipline";
import { saveStrategy, saveTest } from "@/lib/api/library";
import { setPlan } from "@/lib/api/plan";
import { EXAMPLE_REPORT } from "@/lib/mocks/backtest";
import { WATCH_BOARD } from "@/lib/mocks/watch";

const router = { push: vi.fn() };
vi.mock("next/navigation", () => ({ useRouter: () => router }));

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllEnvs();
  vi.clearAllMocks();
});

const trade = () =>
  addEntry({ kind: "trade", market: "XAUUSD", resultPct: 0, followedPlan: true, text: "x" });
const journal = () => JSON.parse(localStorage.getItem("faro.journal") ?? "[]");

describe("La Vigía", () => {
  it("los avisos describen la regla y no dicen qué hacer", () => {
    for (const alert of WATCH_BOARD.alerts) {
      expect(alert.title).toMatch(/^Se cumplió tu regla/);
      expect(`${alert.title} ${alert.detail}`).not.toMatch(/compr[aáeé]|vend[eéa]/i);
    }
  });

  it("muestra el aviso de riesgo y pausar la vigilia oculta sus avisos", () => {
    render(<WatchTower />);
    expect(screen.getByRole("note").textContent).toContain("No son recomendaciones");
    fireEvent.click(screen.getByRole("button", { name: "Pausar Cruce de medias 20/50" }));
    expect(screen.getByText("No hay avisos pendientes.")).toBeTruthy();
  });

  it("anotar un aviso deja una nota que no cuenta como operación", () => {
    render(<WatchTower />);
    fireEvent.click(screen.getByRole("button", { name: "Anotar en mi diario" }));
    expect(journal()).toMatchObject([{ kind: "note" }]);
    expect(screen.getByText(/Hoy llevas 0 de 3/)).toBeTruthy();
  });

  it("con el límite del día cumplido no muestra avisos", () => {
    for (let i = 0; i < 3; i++) trade();
    render(<WatchTower />);
    expect(screen.queryByText(/^Se cumplió tu regla/)).toBeNull();
    expect(screen.getByText(/los avisos quedan en pausa/)).toBeTruthy();
  });
});

describe("nueva vigilia", () => {
  const capitan = () => {
    vi.stubEnv("NODE_ENV", "development");
    setPlan("capitan");
  };

  it("sin probar la estrategia no se puede vigilar", () => {
    capitan();
    saveStrategy(INITIAL_STATE, "");
    render(<NewWatch />);
    expect(screen.queryByRole("button", { name: "Vigilar" })).toBeNull();
    expect(screen.getByRole("link", { name: "Pruébala primero →" })).toBeTruthy();
  });

  it("una estrategia probada se puede vigilar", () => {
    capitan();
    saveStrategy(INITIAL_STATE, "");
    saveTest(INITIAL_STATE, "", EXAMPLE_REPORT);
    render(<NewWatch />);
    fireEvent.click(screen.getByRole("button", { name: "Vigilar" }));
    expect(router.push).toHaveBeenCalledWith("/vigilancia");
    expect(localStorage.getItem("faro.watches")).toContain("Entrada: EMA 20 cruza");
  });

  it("la vista previa no deja crear vigilias", () => {
    vi.stubEnv("NODE_ENV", "development");
    setPlan("navegante");
    saveStrategy(INITIAL_STATE, "");
    render(<NewWatch />);
    expect(screen.getByText("Disponible en Capitán")).toBeTruthy();
    expect(screen.queryByText(INITIAL_STATE.name)).toBeNull();
  });
});
