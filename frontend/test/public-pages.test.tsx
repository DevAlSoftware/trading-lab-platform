import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Landing } from "@/features/landing/Landing";
import { StyleGuide } from "@/features/identidad/StyleGuide";
import { Plans } from "@/features/planes/Plans";
import { PLACEHOLDERS } from "@/lib/brand";
import { PLANS } from "@/lib/plans";

afterEach(cleanup);

describe("páginas públicas", () => {
  it("la landing muestra el aviso de riesgo", () => {
    render(<Landing />);
    expect(screen.getByRole("note").textContent).toContain("no es asesoría de inversión");
  });

  it("los planes no inventan precios ni límites", () => {
    expect(PLANS.filter((p) => p.monthly).map((p) => p.price)).toEqual([
      PLACEHOLDERS.price,
      PLACEHOLDERS.price,
    ]);
    render(<Plans />);
    const row = screen
      .getByRole("rowheader", { name: "Laboratorio: pruebas al día" })
      .closest("tr")!;
    expect(within(row).getAllByText(PLACEHOLDERS.limit)).toHaveLength(3);
  });
});

describe("voz de la marca", () => {
  it("la guía de estilo lleva el aviso de riesgo", () => {
    render(<StyleGuide />);
    expect(screen.getByRole("note").textContent).toContain("cada pantalla de resultados");
  });
});
