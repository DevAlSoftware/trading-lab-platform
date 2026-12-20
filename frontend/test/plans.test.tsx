import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { MyPlan } from "@/features/planes/MyPlan";
import { PlanGate } from "@/features/planes/PlanGate";
import { setPlan } from "@/lib/api/plan";
import { can, type PlanId } from "@/lib/plans";

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllEnvs();
});

const dev = (plan: PlanId) => {
  vi.stubEnv("NODE_ENV", "development");
  setPlan(plan);
};
const watch = () => render(<PlanGate feature="watch">contenido</PlanGate>);

describe("candados por plan", () => {
  it("sin acceso: candado con enlace a planes y sin contenido", () => {
    watch();
    expect(screen.queryByText("contenido")).toBeNull();
    expect(screen.getByText("Disponible en Capitán")).toBeTruthy();
    expect(screen.getByRole("link").getAttribute("href")).toBe("/planes");
  });

  it("una pantalla entera bloqueada conserva su título", () => {
    render(
      <PlanGate feature="watch" lockedScreen={{ eyebrow: "La Vigía", title: "Guardia" }}>
        contenido
      </PlanGate>,
    );
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe("Guardia");
    expect(screen.queryByText("contenido")).toBeNull();
  });

  it("vista previa: candado y contenido", () => {
    dev("navegante");
    watch();
    expect(screen.getByText("contenido")).toBeTruthy();
    expect(screen.getByText("Disponible en Capitán")).toBeTruthy();
  });

  it("con acceso no hay candado", () => {
    dev("capitan");
    watch();
    expect(screen.queryByText(/Disponible en/)).toBeNull();
  });

  it("fuera de desarrollo el plan guardado no cuenta", () => {
    setPlan("capitan");
    watch();
    expect(screen.queryByText("contenido")).toBeNull();
  });

  it("la vigilancia en vivo no está abierta en ningún plan", () => {
    const plans: PlanId[] = ["marinero", "navegante", "capitan"];
    expect(plans.map((plan) => can(plan, "watchLive"))).toEqual(["no", "no", "no"]);
  });
});

describe("mi plan", () => {
  it("el selector solo existe en desarrollo", () => {
    render(<MyPlan />);
    expect(screen.queryByText("Solo en desarrollo")).toBeNull();
  });

  it("cambiar de plan actualiza la pantalla", () => {
    vi.stubEnv("NODE_ENV", "development");
    render(<MyPlan />);
    fireEvent.click(screen.getByRole("button", { name: "Capitán" }));
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Capitán");
  });
});
