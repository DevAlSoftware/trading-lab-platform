export const ROLES = [
  {
    id: "explorador",
    eyebrow: "Explorador · El Puerto",
    title: "Quiero entender desde cero",
    text: "Qué es el trading, cómo se mueven el oro y el Nasdaq, y a aprender sin humo.",
    cta: "Entrar al Puerto →",
    href: "/cursos",
    courseId: "fundamentos",
  },
  {
    id: "estratega",
    eyebrow: "Estratega · El Astillero",
    title: "Conozco indicadores y quiero probar mis reglas",
    text: "Pruebas con costos reales y un tramo de validación para no caer en el sobreajuste. Empiezas con una estrategia base cargada.",
    cta: "Entrar al Astillero →",
    href: "/laboratorio",
    courseId: "backtesting",
  },
  {
    id: "disciplinado",
    eyebrow: "Disciplinado · La Torre",
    title: "Quiero respetar mi plan",
    text: "Límites diarios, bitácora y psicotrading para no sobreoperar.",
    cta: "Subir a La Torre →",
    href: "/disciplina",
    courseId: "riesgo",
  },
] as const;

export type Role = (typeof ROLES)[number];
export type RoleId = Role["id"];

/** `undefined` si no eligió, o si la sesión guardada tiene un perfil que ya no existe. */
export const findRole = (id: string | null | undefined): Role | undefined =>
  ROLES.find((role) => role.id === id);
