# Front de Faro Trading Lab

Next.js (App Router), TypeScript estricto y Tailwind. El brief está en `../BRIEF_FRONT.md` y los
diseños en `../diseno-referencia/`.

```bash
npm install
npm run dev          # http://localhost:3000 (la API va aparte, en el 8000)
npm run lint
npm run typecheck
npm test
npm run format:check
npm run build
```

Con Docker, desde la raíz: `docker compose up --build`. `NEXT_PUBLIC_API_URL` queda fija al
construir la imagen. La API solo acepta por CORS el origen `http://localhost:3000`.

## Estructura

```
app/                rutas
components/ui/      botón, tarjeta, tag, tabla, aviso de riesgo
components/layout/  logo, nav pública, sidebar del panel
features/<espacio>/ pantallas y lógica de cada espacio (hoy: laboratorio)
lib/                marca y textos (brand.ts), cliente de la API, formatos
test/               pruebas (Vitest + Testing Library)
```

Los colores, radios y fuentes son tokens en `app/globals.css`. `/identidad` muestra los
tokens, la voz de la marca y los componentes base; solo existe en desarrollo.
