import { cleanup, render, screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { Landing } from "@/features/landing/Landing";
import { StyleGuide } from "@/features/identidad/StyleGuide";
import { Plans } from "@/features/planes/Plans";
import WhatIsTrading from "@/app/que-es-el-trading/page";
import { PLACEHOLDERS } from "@/lib/brand";
import { PLANS } from "@/lib/plans";

afterEach(cleanup);

describe("páginas públicas", () => {
  it("la landing muestra el aviso de riesgo", () => {
    render(<Landing />);
    expect(screen.getByRole("note").textContent).toContain("no es asesoría de inversión");
  });

  it("la página para novatos avisa el riesgo, no promete y lleva a empezar", async () => {
    render(await WhatIsTrading());
    expect(screen.getByRole("note").textContent).toContain("no es asesoría de inversión");
    expect(screen.getByRole("link", { name: "Empezar en 1 minuto" }).getAttribute("href")).toBe(
      "/empezar",
    );
    expect(screen.getByText("Borrador pendiente de revisión")).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/garantizad|sin riesgo|gana dinero/i);
  });

  it("la landing enlaza a la página para novatos", () => {
    render(<Landing />);
    const link = screen.getByRole("link", { name: "¿Qué es el trading?" });
    expect(link.getAttribute("href")).toBe("/que-es-el-trading");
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
