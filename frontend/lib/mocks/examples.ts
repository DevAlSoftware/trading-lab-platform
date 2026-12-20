// Estrategias de EJEMPLO para copiar y editar. No son recomendaciones.
import { condition, INITIAL_STATE, operand, type FormState } from "@/features/laboratorio/strategy";

const rsi = operand({ name: "rsi", period: "14" });
const level = (value: string) => operand({ kind: "const", value });

export const EXAMPLE_STRATEGIES: { id: string; about: string; form: FormState }[] = [
  {
    id: "cruce",
    about: "Entra cuando la media rápida cruza hacia arriba la lenta.",
    form: INITIAL_STATE,
  },
  {
    id: "rsi",
    about: "Entra cuando el RSI vuelve a subir desde una zona baja.",
    form: {
      ...INITIAL_STATE,
      name: "RSI desde zona baja",
      timeframe: "H4",
      groups: {
        ...INITIAL_STATE.groups,
        entry_long: { mode: "all", conditions: [condition("crosses_above", rsi, level("30"))] },
        exit_long: { mode: "all", conditions: [condition("crosses_above", rsi, level("70"))] },
      },
    },
  },
];
