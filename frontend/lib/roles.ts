export const ROLES = [
  {
    id: "principiante",
    eyebrow: "Principiante · El Puerto",
    title: "Quiero aprender desde cero",
    text: "Lecciones cortas, ejercicios y un glosario. Sin saber nada de mercados.",
    cta: "Entrar al Puerto →",
    href: "/cursos",
  },
  {
    id: "intermedio",
    eyebrow: "Intermedio · El Astillero",
    title: "Tengo una técnica y quiero probarla",
    text: "Armás tus reglas y las probás con datos históricos de oro y Nasdaq.",
    cta: "Entrar al Astillero →",
    href: "/laboratorio",
  },
  {
    id: "avanzado",
    eyebrow: "Avanzado · La Vigía",
    title: "Ya opero y quiero que mis reglas vigilen",
    text: "Guardás tus estrategias y recibís avisos cuando se cumplen. Vos decidís cada operación.",
    cta: "Entrar a La Vigía →",
    href: "/avanzado",
  },
  {
    id: "disciplina",
    eyebrow: "Para todos · La Torre",
    title: "Quiero operar con más disciplina",
    text: "Diario de operaciones, límites propios y psicotrading para no sobreoperar.",
    cta: "Subir a La Torre →",
    href: "/panel",
  },
] as const;

export type RoleId = (typeof ROLES)[number]["id"];
