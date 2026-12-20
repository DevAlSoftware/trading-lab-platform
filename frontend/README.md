# Front de Faro Trading Lab

Next.js (App Router), TypeScript estricto y Tailwind. Las secciones, rutas y planes están definidos
en `../ESTRUCTURA_FRONT.md`.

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

## Datos simulados

Sin backend de usuarios: sesión, avance, estrategias, pruebas y bitácora se guardan en el
navegador. El calendario y los avisos de Vigilancia son de ejemplo. Con `npm run dev` se puede
simular cada plan en `/cuenta/plan`.

## Estructura

```
app/                rutas
components/ui/      botón, tarjeta, tag, tabla, aviso de riesgo, candado
components/layout/  menú de la app (AppShell), nav pública, encabezados
features/<espacio>/ pantallas y lógica de cada espacio
lib/                textos (brand.ts), planes (plans.ts) y datos detrás de lib/api
test/               pruebas (Vitest + Testing Library)
```

Los colores, radios y fuentes son tokens en `app/globals.css`. `/identidad` muestra los
tokens, la voz de la marca y los componentes base; solo existe en desarrollo.
