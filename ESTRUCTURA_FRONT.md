# Estructura y lógica del front (SIN cambios de diseño)

Regla número 1: NO cambies el diseño. Colores, tipografías, componentes y apariencia del front actual se quedan igual. Todas las pantallas nuevas se arman reutilizando los componentes que ya existen. Si falta un componente, compónlo con los existentes y avísame antes de inventar un patrón visual nuevo.

Rama: crea `feat/navegacion` desde `main`. No trabajes en `main`.

Esto define: qué secciones hay, dónde vive cada cosa, qué incluye cada plan y cómo se comporta el front. Es una propuesta: lo marcado [HERMANA] lo valida la trader antes de publicarse; lo marcado [DEFINIR] no se inventa.

## 1. Menú principal (5 entradas fijas, lateral en escritorio, barra inferior en móvil)

| Entrada | Zona de la historia | Qué es |
|---|---|---|
| Hoy | La isla | Inicio: ruta del día, racha, "hoy en el mercado" |
| Aprender | El Puerto | Rutas de cursos, glosario, plantillas de Excel |
| Laboratorio | El Astillero | Armar, probar y guardar estrategias |
| Vigilancia | La Vigía | Tus reglas vigilan el mercado y te avisan (el "bot") |
| Bitácora | La Torre | Psicotrading: check-in, límites, diario, racha |

Fuera del menú, en el menú de usuario: Perfil, Mi plan, Planes, Salir.

## 2. Mapa de rutas

```
/                         Landing (pública)
/que-es-el-trading        Página para novatos (pública), ver sección 4
/planes                   Comparación de planes (pública)
/empezar                  Primer minuto + elegir camino + crear cuenta
/hoy
/aprender                 Rutas
/aprender/ruta/[id]       Camino de lecciones de una ruta
/aprender/leccion/[id]    Lección con video, resumen y ejercicio
/aprender/glosario
/aprender/plantillas      Plantillas de Excel (descargas)
/laboratorio              Resumen: nueva prueba + últimas pruebas
/laboratorio/nueva        Constructor de estrategia
/laboratorio/estrategias  Mis estrategias (guardar, duplicar, comparar, importar/exportar JSON)
/laboratorio/prueba/[id]  Resultado (prueba vs validación, aviso de sobreajuste, aviso de riesgo)
/laboratorio/plantillas   Estrategias de ejemplo para copiar y editar
/mercados                 Catálogo de instrumentos (ver sección 5)
/mercado/calendario       Calendario económico y noticias
/vigilancia               Mis vigilias + avisos
/vigilancia/nueva         Crear vigilia desde una estrategia guardada
/bitacora                 Check-in de hoy + límites
/bitacora/diario          Diario de operaciones
/bitacora/revision        Revisión semanal
/cuenta/perfil
/cuenta/plan              Mi plan: uso y límites
```

## 3. Dónde va cada cosa que pediste
- **Psicotrading:** en DOS lugares. Aprender → ruta "Mente y disciplina" (teoría y ejercicios). Bitácora (práctica diaria). Ambos se enlazan entre sí.
- **Cursos:** en Aprender, organizados en rutas (sección 4).
- **Divisas e instrumentos:** selector en el Laboratorio y en Vigilancia, alimentado por `/mercados` (sección 5).
- **Estrategias:** Laboratorio. Constructor + Mis estrategias + estrategias de ejemplo.
- **Plantillas:** dos tipos, no los mezcles. Plantillas de Excel en Aprender → Plantillas. Estrategias de ejemplo en Laboratorio → Plantillas.
- **El bot:** es La Vigía (menú "Vigilancia"). No opera ni da señales: las reglas del propio usuario vigilan el gráfico y avisan "se cumplió tu regla X". El usuario confirma siempre. Hoy en modo práctica (datos históricos); en vivo y MT5 son fases posteriores, deja el espacio preparado con aviso "próximamente".
- **Calendario y noticias:** card "Hoy en el mercado" en /hoy (eventos de alto impacto) y página completa en /mercado/calendario, enlazada también desde Vigilancia. Datos mock detrás de una interfaz `lib/api` para cambiar de proveedor luego.

## 4. Cursos (contenido propuesto) [HERMANA valida]
Rutas y lecciones. Cada lección: título, duración, video (placeholder), resumen, ejercicio, y enlace al Laboratorio cuando aplique.

**Ruta 1: Principiante, "Antes de arriesgar un peso"**
1. Qué es el trading (y qué no es)
2. Quién mueve el precio: mercado, brókeres, oferta y demanda
3. Oro y Nasdaq: cómo se mueven
4. Leer un gráfico: velas y temporalidades
5. Spread, comisión y deslizamiento
6. Apalancamiento y margen: por qué amplifica las pérdidas
7. Stop loss y objetivo
8. Cuánto arriesgar por operación
9. Punto de control: tu primera prueba (se hace en el Laboratorio)

**Ruta 2: Intermedio, "Probar con método"**: reglas y condiciones, indicadores (medias, RSI, ATR), cómo se prueba una estrategia, costos reales, sobreajuste y validación, cómo leer los resultados.

**Ruta 3: Mente y disciplina (psicotrading)**: sesgos y emociones (miedo, euforia, FOMO), sobreoperar, plan de trading, límites diarios, diario y revisión semanal.

**Ruta 4: Avanzado, "Tus reglas vigilando"**: convertir una estrategia en vigilia, interpretar avisos sin seguirlos a ciegas, calendario y noticias, riesgo de portafolio básico.

Las rutas 2 a 4 se desbloquean con el progreso o con el plan [DEFINIR].

**Página pública `/que-es-el-trading` (para novatos):** explicación simple, sin jerga: qué es, cómo se gana y se pierde, riesgos (apalancamiento), qué es una estrategia, qué hace y qué NO hace Faro, glosario corto y botón "Empezar en 1 minuto". Tono educativo, sin promesas. Enlazada desde la landing y desde Aprender.

## 5. Mercados (divisas e instrumentos)
Catálogo en `/mercados` alimentado por `GET /instruments` del backend.
- Activos hoy: Oro (XAUUSD), Nasdaq 100 (NAS100).
- "Próximamente" (marcados así, sin funcionar): lista a definir con la trader [HERMANA], por ejemplo pares de divisas principales e índices. No los actives hasta tener datos y costos calibrados.
- Cada instrumento muestra: nombre, símbolo, estado, y costos de ejemplo (spread/comisión) marcados como "de ejemplo".
- El selector del Laboratorio y de Vigilancia solo permite instrumentos activos y según el plan.
- "Importar": deja previsto `/laboratorio/estrategias` con importar/exportar JSON de estrategias, y un punto de extensión para cargar datos propios en CSV [DEFINIR si se hace].

## 6. Planes y qué incluye cada uno
Un solo archivo `lib/plans.ts` con la matriz de funciones; NINGUNA pantalla compara el nombre del plan a mano, todas consultan `can(feature)` y `limit(feature)`. Precios y límites son `[PRECIO]` y `[LÍMITE]` hasta definirlos.

| Función | Marinero (gratis) | Navegante | Capitán |
|---|---|---|---|
| Ruta Principiante | Primeras lecciones | Completa | Completa |
| Rutas Intermedio / Mente y disciplina / Avanzado | Vista previa | Sí | Sí |
| Plantillas de Excel | No | Sí | Sí |
| Laboratorio: pruebas al día | [LÍMITE] | [LÍMITE] | [LÍMITE] |
| Mercados | Oro (ejemplo) | Oro y Nasdaq | Oro, Nasdaq y los nuevos |
| Estrategias guardadas | [LÍMITE] | [LÍMITE] | [LÍMITE] |
| Explicaciones con IA | No | Con tope | Tope mayor |
| Bitácora | Básica (check-in y límites) | Completa | Completa |
| Calendario y noticias | Básico | Completo | Completo |
| Vigilancia (modo práctica) | No | Vista previa | Sí |
| Vigilancia en vivo (futuro) | No | No | Próximamente |

**Visuales de cada plan (con los componentes existentes):**
- Funciones bloqueadas: se ven pero con candado y texto "Disponible en [plan]" y enlace a /planes. Nunca desaparecen del menú.
- Contador de uso ("3 de [LÍMITE] pruebas hoy") en Hoy y en Laboratorio.
- `/cuenta/plan`: plan actual, uso del día, qué incluye y qué se desbloquea al subir.
- `/planes`: tabla comparativa generada desde `lib/plans.ts`.
- Para probar cada vista: un selector de plan SOLO en modo desarrollo (para simular Marinero / Navegante / Capitán).

## 7. Comportamiento (lógica)
- Auth simulada (localStorage con try/catch) y guardas de ruta: sin sesión, las rutas privadas redirigen a /empezar.
- Estado simulado persistente: lecciones completadas, luces de progreso, racha de disciplina (con 1 escudo de descanso), check-ins, estrategias guardadas, pruebas usadas hoy.
- Todo dato detrás de `lib/api` con interfaces tipadas: hoy mock, mañana backend real. Laboratorio usa `POST /backtests/run` real y cae a mock etiquetado "datos de ejemplo" si falla.
- Laboratorio: campo "¿qué esperas que pase?" (hipótesis) antes de correr la prueba.
- Gamificación SOLO de disciplina y método: rachas, luces por lecciones, insignias por proceso. Prohibido: puntos por cantidad de operaciones, rankings de rentabilidad, confeti al ganar, notificaciones que empujen a operar.

## 8. Reglas de producto (no negociables)
Educativo. Sin señales ni "compra/vende". Sin promesas de ganancias. Aviso de riesgo visible en toda pantalla con resultados. Avisos de Vigilancia descriptivos, nunca prescriptivos. Marcar datos de ejemplo. Nunca credenciales de bróker. Ley 1581 en el registro. No inventar precios, límites ni textos legales.

## 9. Cómo trabajar (poco consumo de tokens)
Paso 1, sin escribir código: lista las rutas y pantallas que existen hoy, qué se puede reutilizar, y dime qué de este documento chocaría con lo existente. Espera mi visto bueno.
Luego, un paso a la vez y mostrándome cada uno:
1. Menú nuevo (AppShell) con las 5 entradas, reutilizando el estilo actual.
2. Rutas y pantallas vacías con los componentes existentes (esqueleto de todo el mapa).
3. `lib/plans.ts` + bloqueos + vistas de plan (/planes, /cuenta/plan).
4. Aprender: rutas, lecciones y datos de cursos.
5. Laboratorio: constructor, Mis estrategias, mercados.
6. Bitácora y Vigilancia (modo práctica) y calendario.
7. Página /que-es-el-trading y pulido.
Al terminar cada paso: qué hiciste, cómo correrlo, qué falta. Actualiza CLAUDE.md.
