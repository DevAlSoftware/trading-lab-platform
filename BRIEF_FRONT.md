# Brief: implementar el front de "Faro Trading Lab" (versión 2 del diseño)

Rol: sos el desarrollador front del proyecto `trading-lab`. Lee primero `CLAUDE.md` (reglas del producto y del motor). Este brief define SOLO el front y es la fuente de verdad visual.
IMPORTANTE: reemplaza cualquier front o brief anterior. El diseño cambió: nueva navegación, nuevas pantallas y más emoción.

## 1. Qué es
Plataforma educativa en español para aprender y probar estrategias de trading (oro XAUUSD y Nasdaq 100 NAS100). Nunca da señales ni consejos de inversión; el usuario siempre decide. Marca: **Faro Trading Lab**, guía **Mara, la farera** (nombres propuestos: deben vivir en un solo archivo de constantes).

## 2. Referencia visual
`diseno-referencia/` tiene las pantallas en HTML con estilos inline. Léelas como código (Read) y reprodúcelas fielmente: layout, colores, espaciados y textos están ahí. No necesitas navegador. No copies el HTML tal cual: conviértelo en componentes reutilizables.

| Archivo | Ruta | Notas |
|---|---|---|
| Main.dc.html | `/identidad` | Guía de estilo (solo dev) |
| Landing.dc.html | `/` | Pública |
| Onboarding.dc.html | `/empezar` | Primer minuto: mini-ejercicio, primera luz, elegir camino, crear cuenta |
| Hoy.dc.html | `/hoy` | Inicio tras entrar: isla, ruta del día, racha |
| Aprender.dc.html | `/aprender` | Camino de lecciones (no lista) |
| Laboratorio.dc.html | `/laboratorio` | Incluye campo "hipótesis" antes de probar |
| Vigilancia.dc.html | `/vigilancia` | "Mis reglas de vigilancia", modo práctica |
| Bitacora.dc.html | `/bitacora` | Check-in, límites, racha, insignias |
| Movil.dc.html | (responsive) | Cómo se ve la navegación en teléfono |
| Planes.dc.html | `/planes` | Pública |

## 3. Navegación (lo más importante del rediseño)
- App autenticada: **5 entradas fijas** Hoy, Aprender, Laboratorio, Vigilancia, Bitácora. Menú lateral en escritorio; **barra inferior de 5 pestañas en móvil** (ver Movil.dc.html).
- Cada entrada muestra el nombre claro y debajo el nombre de la isla (El Puerto, El Astillero, La Vigía, La Torre).
- La isla ilustrada vive en `/hoy` como resumen de progreso, NUNCA como forma de llegar a las herramientas.
- Un solo componente `AppShell` con la navegación; cada pantalla solo aporta su contenido.

## 4. Tokens de diseño (CSS variables / tailwind theme)
- Noche `#0B1B2B` fondo · Marea `#12283D` tarjetas · Lámpara `#F5B544` acción/luz/logro · Bahía `#3CC1B8` progreso/disciplina · Coral `#F0735A` riesgo/avisos · Espuma `#F4F1EA` texto
- Texto secundario `#A9B8C6` · líneas `#23405A`
- Fuentes: Space Grotesk (títulos 500/700), Inter (cuerpo 400/500/600), con `next/font`.
- Tema oscuro único por ahora. Radios grandes (12 a 26 px), mucho aire.
- Accesibilidad: los estados nunca dependen solo del color (círculo lleno, anillo, raya punteada, check, candado). Contraste AA mínimo.
- La ilustración de la isla es un SVG: extraerlo a un componente `IslandScene` con prop `nodes` (muestra las 4 luces de progreso).

## 5. Stack y estructura
- Next.js (App Router) + TypeScript estricto + Tailwind. Carpeta `frontend/` junto a `backend/`.
- `app/` rutas · `components/ui` (botón, tarjeta, tag, tabla, aviso de riesgo, barra de progreso) · `components/layout` (NavPública, AppShell) · `components/brand` (Logo, IslandScene, Mara) · `features/<espacio>` · `lib/` (marca, api client, mocks).
- Sin librerías pesadas. Gráficos: Recharts o SVG propio.
- ESLint + Prettier, `npm run build` limpio, Dockerfile y servicio en `docker-compose.yml` (puerto 3000), `NEXT_PUBLIC_API_URL`.

## 6. Alcance de esta entrega ("forma primero, función después")
Todo el front con **datos simulados** detrás de `lib/api` con interfaces tipadas, para cambiar a datos reales sin tocar pantallas.
- Onboarding sin registro: mini-ejercicio (¿se cumple la regla en el gráfico?), "primera luz", elegir camino y luego crear cuenta. Auth **simulada** (localStorage con try/catch).
- Estado simulado: luces encendidas, lecciones completadas, racha de disciplina, check-ins, pruebas usadas hoy (límite por plan).
- Laboratorio: conectar al backend real `POST /backtests/run` (ejemplos en `backend/examples/`). Si falla, mock con la etiqueta "datos de ejemplo". Mantener: métricas en prueba vs validación, aviso de sobreajuste, tabla de operaciones, aviso de riesgo y campo de hipótesis.
- Aprender, Vigilancia (modo práctica), Bitácora y Planes: contenido mock en `lib/mocks`.
- NO construir todavía: pagos, base de datos, alertas reales, datos en vivo, conexión a bróker.

## 7. Reglas de producto (no negociables)
- Educativo. Nada de "compra/vende", señales, promesas de ganancias, testimonios ni afiliados de brokers.
- Aviso de riesgo visible en toda pantalla con resultados.
- Alertas descriptivas ("se cumplió tu regla X"), nunca prescriptivas. Se llaman "Mis reglas de vigilancia", nunca "señales" o "recomendaciones".
- **Gamificación sana:** rachas de disciplina (con escudo de descanso), luces por lecciones, insignias por método y por respetar límites. PROHIBIDO: puntos por cantidad de operaciones, rankings de rentabilidad, confeti o efectos de casino al ganar, notificaciones que empujen a operar.
- Marcar datos sintéticos o de ejemplo.
- Nunca pedir ni guardar credenciales de bróker. Aviso de datos (Ley 1581) en el registro.
- Placeholders visibles entre corchetes: `[PRECIO]`, `[LÍMITE]`, `[NOMBRE]`, `[RAZÓN SOCIAL]`, `[CONTACTO]`, `[PASARELA]`, `[TEXTO LEGAL]`, `[ENLACE ...]`. No inventes precios, límites ni textos legales.
- Tono: tuteo cálido y claro (el diseño usa voseo; deja los textos en un archivo para poder cambiarlo), sin hype. Ver "Cómo hablamos" en Main.dc.html.

## 8. Calidad
- Responsive: el diseño está a 1440 px; en móvil la navegación pasa a barra inferior. Accesible: foco visible, labels, `alt`/`aria-label`.
- Componentes pequeños, sin estilos duplicados (los HTML de referencia repiten estilos inline: conviértelos).
- Tests básicos: aviso de riesgo presente en resultados, redirección tras el onboarding, navegación activa correcta.

## 9. Orden de trabajo (un paso, me muestras, y sigues)
1. Scaffold `frontend/`, tokens, fuentes, componentes base (Logo, IslandScene, tarjeta, botón, aviso de riesgo), Dockerfile.
2. `AppShell` (menú lateral + barra inferior móvil) y `/hoy`.
3. Landing + Planes (públicas).
4. Onboarding `/empezar` + auth simulado.
5. Aprender (camino de lecciones).
6. Laboratorio conectado al backend.
7. Bitácora y Vigilancia (modo práctica).
8. `/identidad` y pulido.

Al terminar cada paso: qué hiciste, cómo correrlo y qué falta. Actualiza `CLAUDE.md` con la estructura del front.
