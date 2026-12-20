# Front de Faro Trading Lab

Next.js (App Router), TypeScript estricto y Tailwind. El brief está en `../BRIEF_FRONT.md` y los
diseños en `../diseno-referencia/`.

```bash
npm install
npm run dev          # http://localhost:3000 (la API va aparte, en el 8000)
npm run format:check
npm run lint
npm test
npm run build
npm run typecheck
```

Con Docker, desde la raíz: `docker compose up --build`. `NEXT_PUBLIC_API_URL` queda fija al
construir la imagen.

## Avance (brief §9)

- [x] 1. Base: tokens, fuentes, componentes, Dockerfile
- [ ] 2. `AppShell` y `/hoy`
- [ ] 3. Landing y Planes
- [ ] 4. `/empezar` y auth simulado
- [ ] 5. Aprender
- [ ] 6. Laboratorio
- [ ] 7. Bitácora y Vigilancia
- [ ] 8. `/identidad` completa y pulido

Mientras tanto `/` es una portada provisional y `/identidad` (solo en desarrollo) muestra los
componentes.

## Estructura

```
app/                rutas
components/ui/      botón, tarjeta, tag, tabla, barra de progreso, aviso de riesgo
components/brand/   logo, isla, Mara
components/layout/  nav pública y AppShell (desde el paso 2)
features/<espacio>/ pantallas y lógica de cada espacio
lib/                marca, navegación, mercados y textos
lib/api, lib/mocks  datos simulados con interfaces tipadas (desde el paso 2)
test/               pruebas (Vitest + Testing Library)
```

## Pantallas que vienen después (sin diseño todavía)

Ninguna cambia la navegación de cinco entradas: cada una es una ruta y una carpeta en `features/`,
y se asigna a una entrada en `paths` de `lib/navigation.ts`.

| Pantalla                        | Ruta sugerida              | Carpeta                                 | Entrada del menú |
| ------------------------------- | -------------------------- | --------------------------------------- | ---------------- |
| Calendario económico y noticias | `/calendario`              | `features/calendario`                   | Hoy              |
| Constructor y "Mis estrategias" | `/laboratorio/estrategias` | `features/estrategias`                  | Laboratorio      |
| Lección con video               | `/aprender/[leccion]`      | `features/aprender`                     | Aprender         |
| Selector de mercados            | es un componente           | `components/ui`, sobre `lib/markets.ts` | ninguna          |
