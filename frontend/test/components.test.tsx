import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { IslandScene } from "@/components/brand/IslandScene";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { RiskNotice } from "@/components/ui/RiskNotice";
import { StyleGuide } from "@/features/identidad/StyleGuide";
import { APP_NAV } from "@/lib/navigation";

afterEach(cleanup);

describe("componentes base", () => {
  it("el aviso de riesgo usa el texto de la API si llega", () => {
    const { rerender } = render(<RiskNotice variant="results" />);
    expect(screen.getByRole("note").textContent).toContain("no es asesoría de inversión");
    rerender(<RiskNotice text="Texto de la API" />);
    expect(screen.getByRole("note").textContent).toContain("Texto de la API");
  });

  it("la isla dice cuántas luces hay encendidas, sin depender del color", () => {
    render(
      <IslandScene
        nodes={[
          { label: "Puerto", lit: true },
          { label: "Astillero", lit: false },
        ]}
      />,
    );
    const scene = screen.getByRole("img");
    expect(scene.getAttribute("aria-label")).toContain("1 de 2 luces encendidas: Puerto");
    // La encendida lleva halo (dos círculos) y la apagada no.
    expect(scene.querySelectorAll('[data-lit="true"] circle')).toHaveLength(2);
    expect(scene.querySelectorAll('[data-lit="false"] circle')).toHaveLength(1);
  });

  it("la barra de progreso no se pasa del 100 %", () => {
    render(<ProgressBar value={9} max={6} label="Avance" />);
    const bar = screen.getByRole("progressbar", { name: "Avance" });
    expect((bar.firstElementChild as HTMLElement).style.width).toBe("100%");
  });

  it("la guía de identidad lleva el aviso y las cinco entradas", () => {
    render(<StyleGuide />);
    expect(screen.getByRole("note")).toBeTruthy();
    for (const item of APP_NAV) expect(screen.getByText(item.island)).toBeTruthy();
  });
});
