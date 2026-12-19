# Brief: implementar el front de "Faro Trading Lab"

Rol: sos el desarrollador front del proyecto `trading-lab`. Lee primero `CLAUDE.md` del repo (reglas del producto y del motor). Este brief define SOLO el front y es la fuente de verdad visual.

## 1. Qué es
Plataforma educativa en español para aprender y probar estrategias de trading (oro XAUUSD y Nasdaq 100 NAS100). El usuario nunca recibe señales ni consejos de inversión; el trader siempre decide. Marca: **Faro Trading Lab**, personaje **Mara, la farera** (nombres propuestos, deben vivir en un solo archivo de constantes para cambiarlos fácil).

## 2. Referencia visual
La carpeta `diseno-referencia/` tiene las 8 pantallas en HTML con estilos inline. Ábrelas en el navegador y reprodúcelas fielmente (layout, espaciados, textos). No copies el HTML tal cual: conviértelo en componentes reutilizables.

| Archivo | Ruta a crear |
|---|---|
| Main.dc.html | `/identidad` (solo dev, guía de estilo) |
| Landing.dc.html | `/` |
| Roles.dc.html | `/rol` (paso 2 tras registro/login) |
| Panel.dc.html | `/panel` |
| Cursos.dc.html | `/cursos` y `/cursos/[id]` |
| Laboratorio.dc.html | `/laboratorio` |
| Avanzado.dc.html | `/avanzado` |
| Planes.dc.html | `/planes` |

## 3. Tokens de diseño (centralizar en CSS variables / tailwind theme)
- Noche `#0B1B2B` fondo · Marea `#12283D` tarjetas · Lámpara `#F5B544` acción principal · Bahía `#3CC1B8` progreso/datos · Coral `#F0735A` riesgo/alerta · Espuma `#F4F1EA` texto
- Texto secundario `#A9B8C6` · líneas `#23405A`
- Tipografías: Space Grotesk (títulos 500/700), Inter (cuerpo 400/500/600). Cargar con `next/font`.
- Tema oscuro único por ahora.

## 4. Stack y estructura
- Next.js (App Router) + TypeScript estricto + Tailwind. Carpeta `frontend/` en el repo, junto a `backend/`.
- Estructura: `app/` (rutas), `components/ui` (botón, tarjeta, tag, tabla, aviso de riesgo), `components/layout` (nav pública, sidebar del panel), `features/<espacio>` (cursos, laboratorio, avanzado, planes), `lib/` (constantes de marca, api client, mocks).
- Sin librerías pesadas. Gráfico de equity: una sola lib liviana (p. ej. Recharts) o SVG propio.
- ESLint + Prettier, `npm run build` sin errores, Dockerfile y servicio en `docker-compose.yml` (puerto 3000), variable `NEXT_PUBLIC_API_URL`.

## 5. Alcance de esta entrega ("forma primero, función después")
Todo el front con **datos simulados** detrás de una capa `lib/api` con interfaces tipadas, para cambiar a datos reales después sin tocar las pantallas.
- Login/registro **simulados** (estado en localStorage con try/catch) → elegir rol → panel. Roles: Principiante→/cursos, Intermedio→/laboratorio, Avanzado→/avanzado, Disciplina→/panel (La Torre).
- Plan gratis simulado: contador de pruebas diarias en el panel y en el laboratorio.
- Laboratorio: conectar el formulario al backend real `POST /backtests/run` (ya existe, ver ejemplos en `backend/examples/`). Si el backend no responde, mostrar mock con la etiqueta "datos de ejemplo". Mantener visibles: métricas en muestra vs validación, advertencia de sobreajuste, tabla de operaciones, y aviso de riesgo.
- Cursos, Avanzado (La Vigía en modo práctica) y Planes: contenido mock desde `lib/mocks`.
- No construir todavía: pagos, base de datos, alertas reales, datos de mercado en vivo, conexión a bróker.

## 6. Reglas de producto (no negociables)
- Herramienta educativa. Nada de "compra/vende", señales, promesas de ganancias, testimonios ni links de afiliados de brokers.
- Aviso de riesgo fijo y visible en toda pantalla con resultados.
- Texto de alertas siempre descriptivo ("se cumplió tu regla X"), nunca prescriptivo.
- Marcar claro cuando algo son datos sintéticos o de ejemplo.
- Nunca pedir ni guardar credenciales de bróker. Cumplir Ley 1581 (aviso de datos en el registro).
- Placeholders sin definir se mantienen visibles entre corchetes: `[PRECIO]`, `[LÍMITE]`, `[RAZÓN SOCIAL]`, `[CONTACTO]`, `[PASARELA]`. No inventes precios ni límites.
- Tono: tuteo cálido y claro, sin jerga ni hype. Ver sección "Cómo hablamos" en Main.dc.html.

## 7. Calidad
- Responsive (mínimo tablet; el diseño está a 1440px). Accesible: contraste, foco visible, labels, `alt`.
- Componentes pequeños y sin duplicar estilos; nada de estilos inline copiados.
- Tests básicos de los componentes críticos (aviso de riesgo presente en resultados, redirección por rol).

## 8. Orden de trabajo (haz un paso y muéstrame antes del siguiente)
1. Scaffold `frontend/`, tokens, fuentes, componentes base, Dockerfile.
2. Landing + Planes (públicas).
3. Auth simulado + Roles + Panel con sidebar.
4. Cursos.
5. Laboratorio conectado al backend.
6. Avanzado (La Vigía, modo práctica).
7. `/identidad` y pulido final.

Al terminar cada paso: qué hiciste, cómo correrlo y qué falta. Actualiza `CLAUDE.md` con la estructura del front.
