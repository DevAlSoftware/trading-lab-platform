// Las cinco entradas fijas de la app (brief §3). El AppShell del paso 2 sale de aquí.
// Una pantalla nueva no suma una entrada: cuelga de una de estas, agregando su ruta a `paths`.
export const APP_NAV = [
  { id: "hoy", href: "/hoy", label: "Hoy", island: "La isla", paths: ["/hoy"] },
  {
    id: "aprender",
    href: "/aprender",
    label: "Aprender",
    island: "El Puerto",
    paths: ["/aprender"],
  },
  {
    id: "laboratorio",
    href: "/laboratorio",
    label: "Laboratorio",
    island: "El Astillero",
    paths: ["/laboratorio"],
  },
  {
    id: "vigilancia",
    href: "/vigilancia",
    label: "Vigilancia",
    island: "La Vigía",
    paths: ["/vigilancia"],
  },
  {
    id: "bitacora",
    href: "/bitacora",
    label: "Bitácora",
    island: "La Torre",
    paths: ["/bitacora"],
  },
] as const;
