import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { Journal, weekSummary } from "@/features/bitacora/Journal";
import { Today } from "@/features/bitacora/Today";
import { Calendar } from "@/features/mercado/Calendar";
import { dayStatus, DEFAULT_LIMITS, streak, type Discipline } from "@/lib/api/discipline";
import { setPlan } from "@/lib/api/plan";
import { CALENDAR } from "@/lib/mocks/calendar";

afterEach(() => {
  cleanup();
  localStorage.clear();
  vi.unstubAllEnvs();
});

const paid = () => {
  vi.stubEnv("NODE_ENV", "development");
  setPlan("navegante");
};
const entry = (date: string, resultPct: number, followedPlan = true) => ({
  id: `${date}${resultPct}`,
  date,
  kind: "trade" as const,
  market: "XAUUSD",
  resultPct,
  followedPlan,
  text: "",
});
const data = (patch: Partial<Discipline>): Discipline => ({
  checkIns: [],
  limits: DEFAULT_LIMITS,
  entries: [],
  reviews: [],
  ...patch,
});

describe("racha con escudo", () => {
  const today = "2026-03-10";
  it.each([
    [[], 0, false],
    [["2026-03-10", "2026-03-09"], 2, false],
    // Hoy sin check-in todavía no rompe la racha.
    [["2026-03-09", "2026-03-08"], 2, false],
    // Un día perdonado no suma.
    [["2026-03-10", "2026-03-08"], 2, true],
    [["2026-03-10", "2026-03-08", "2026-03-06"], 2, true],
    [["2026-03-07"], 0, false],
    // Cruza de mes.
    [["2026-03-10", "2026-03-07"], 1, false],
  ])("%j da %i días", (dates, days, shieldUsed) => {
    expect(streak(dates, today)).toEqual({ days, shieldUsed });
  });

  it("cuenta días seguidos entre meses", () => {
    expect(streak(["2026-03-01", "2026-02-28"], "2026-03-01").days).toBe(2);
  });
});

describe("límites del día", () => {
  const day = "2026-03-10";
  it("se cumplen por pérdida neta o por número de operaciones", () => {
    const loss = data({ entries: [entry(day, -0.7), entry(day, -0.3)] });
    expect(dayStatus(loss, day)).toEqual({ trades: 2, lossPct: 1, reached: true });
    const count = data({ entries: [1, 2, 3].map((n) => entry(day, n)) });
    expect(dayStatus(count, day)).toEqual({ trades: 3, lossPct: 0, reached: true });
    expect(dayStatus(data({ entries: [entry(day, -0.5)] }), day).reached).toBe(false);
  });

  it("la semana cuenta el proceso y los días en que se pasó", () => {
    const week = weekSummary(
      data({
        entries: [entry(day, -1), entry("2026-03-09", -2, false), entry("2026-03-01", -9)],
      }),
      day,
    );
    expect(week).toEqual({ checkIns: 0, trades: 2, followedPlan: 1, daysOverLimit: 1 });
  });
});

describe("bitácora", () => {
  it("guardar el check-in suma un día a la racha", () => {
    render(<Today />);
    fireEvent.click(screen.getByRole("button", { name: "Guardar check-in" }));
    expect(screen.getByText("día seguido")).toBeTruthy();
    expect(screen.getByRole("note")).toBeTruthy();
  });

  it("los límites propios se guardan", () => {
    render(<Today />);
    fireEvent.change(screen.getByLabelText("Máximo de operaciones"), { target: { value: "2" } });
    fireEvent.click(screen.getByRole("button", { name: "Guardar límites" }));
    expect(screen.getByText(/0 de 2 operaciones/)).toBeTruthy();
  });

  it("el plan gratis no abre el diario", () => {
    render(<Journal />);
    expect(screen.queryByRole("button", { name: "Guardar en el diario" })).toBeNull();
    expect(screen.getByText("Disponible en Navegante")).toBeTruthy();
  });

  it("con plan de pago se anota una operación", () => {
    paid();
    render(<Journal />);
    fireEvent.change(screen.getByLabelText(/Por qué la hiciste/), {
      target: { value: "Siguió mi regla" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Guardar en el diario" }));
    expect(screen.getByText("Siguió mi regla", { selector: "p" })).toBeTruthy();
  });
});

describe("calendario", () => {
  it("el plan básico solo ve hoy, marcado como ejemplo", () => {
    render(<Calendar events={CALENDAR} />);
    expect(screen.getByText("Datos de ejemplo.")).toBeTruthy();
    expect(screen.queryByText("Informe de empleo (ejemplo)")).toBeNull();
    cleanup();
    paid();
    render(<Calendar events={CALENDAR} />);
    expect(screen.getByText("Informe de empleo (ejemplo)")).toBeTruthy();
  });
});
