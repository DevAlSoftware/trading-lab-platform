import type { NextConfig } from "next";

// Rutas del menú anterior: enlaces guardados siguen funcionando.
const MOVED = [
  ["/entrar", "/empezar"],
  ["/rol", "/empezar/camino"],
  ["/panel", "/hoy"],
  ["/cursos", "/aprender"],
  ["/cursos/:id", "/aprender/leccion/:id"],
  ["/avanzado", "/vigilancia"],
  ["/disciplina", "/bitacora"],
];

const nextConfig: NextConfig = {
  // Deja un servidor autocontenido para la imagen de Docker.
  output: "standalone",
  async redirects() {
    return MOVED.map(([source, destination]) => ({ source, destination, permanent: false }));
  },
};

export default nextConfig;
