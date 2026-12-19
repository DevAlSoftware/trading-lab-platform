import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Deja un servidor autocontenido para la imagen de Docker.
  output: "standalone",
};

export default nextConfig;
