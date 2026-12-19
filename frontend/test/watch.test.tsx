import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { WatchTower } from "@/features/avanzado/WatchTower";
import { PANEL_SUMMARY } from "@/lib/mocks/panel";
import { WATCH_BOARD } from "@/lib/mocks/watch";

afterEach(cleanup);

const { limits } = PANEL_SUMMARY;

describe("La Vigía", () => {
  it("los avisos describen la regla y no dicen qué hacer", () => {
    for (const alert of WATCH_BOARD.alerts) {
      expect(alert.title).toMatch(/^Se cumplió tu regla/);
      expect(`${alert.title} ${alert.detail}`).not.toMatch(/compr[aáeé]|vend[eéa]/i);
    }
  });

  it("muestra el aviso de riesgo y pausar la vigilia oculta sus avisos", () => {
    render(<WatchTower board={WATCH_BOARD} limits={limits} />);
    expect(screen.getByRole("note").textContent).toContain("No son recomendaciones");
    fireEvent.click(screen.getByRole("button", { name: "Pausar Cruce de medias 20/50" }));
    expect(screen.getByText("No hay avisos pendientes.")).toBeTruthy();
  });

  it("con el límite del día cumplido no muestra avisos", () => {
    render(<WatchTower board={WATCH_BOARD} limits={{ ...limits, trades: limits.maxTrades }} />);
    expect(screen.queryByText(/^Se cumplió tu regla/)).toBeNull();
    expect(screen.getByText(/los avisos quedan en pausa/)).toBeTruthy();
  });
});
