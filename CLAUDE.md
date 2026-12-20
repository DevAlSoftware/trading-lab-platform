# Trading Lab: contexto para el agente del proyecto

Leé este archivo antes de tocar nada. Resume qué es el proyecto, qué ya está hecho, las reglas
que no se deben romper y qué sigue.

## Qué es
Plataforma educativa de trading en español: la persona aprende, prueba su propia estrategia con
datos históricos y practica disciplina antes de arriesgar dinero real.
Mercados de la v1: oro (XAUUSD) y Nasdaq 100 (NAS100).

## Guardarraíles de producto (no negociables)
- Es una herramienta educativa. NO da señales de compra/venta, NO recomienda entradas, NO es
  asesoría de inversión, NO opera cuentas de terceros, NO se conecta a brókers (por ahora).
- Nada de promesas de ganancias, testimonios de plata ganada ni enlaces de afiliados a brókers.
- Aviso de riesgo visible en cada pantalla de resultados (ya viene en `disclaimer` de la API).
- Nunca guardar claves o contraseñas de brókers.
- Antes de abrir al público: consulta con un abogado financiero (regulación de la Superfinanciera).
- Datos personales: cumplir la Ley 1581 de Colombia.

## Estado actual (Fase 1 terminada)
Backend en Python 3.12 + FastAPI, en `backend/`:
- DSL de reglas en JSON (`domain/rules.py`), indicadores SMA/EMA/RSI/ATR (`domain/indicators.py`).
- Motor de backtesting (`domain/backtest.py`) y métricas (`domain/metrics.py`).
- Tramo de validación (out-of-sample) con aviso de posible sobreajuste.
- API: `POST /backtests/run`, `GET /instruments`, `GET /indicators`, `GET /health` (docs en `/docs`).
- 18 pruebas (pytest), Docker Compose, CI (GitHub Actions).

Limitaciones conocidas:
- Sin datos reales todavía: la API usa datos SINTÉTICOS (sus resultados no significan nada).
- Costos de los instrumentos de ejemplo: calibrar con el bróker real.
- El front tiene datos simulados (ver abajo). Sin usuarios reales, base de datos, pagos ni IA integrada.

## Front (`frontend/`)
Marca Faro Trading Lab. Next.js + TypeScript + Tailwind. El diseño actual NO se cambia: las
pantallas nuevas se arman con los componentes existentes. Estructura y lógica: `ESTRUCTURA_FRONT.md`
(reemplaza a briefs anteriores), por los pasos de su §9 y con visto bueno (hecho: pasos 1 a 7).
- Menú: `components/layout/AppShell.tsx` y `APP_NAV` en `lib/brand.ts`. Las rutas viejas redirigen
  (`next.config.ts`).
- `app/` rutas, `components/ui` y `components/layout` base, `features/<espacio>`, `lib/`.
- Planes: matriz única en `lib/plans.ts`; las pantallas preguntan con `usePlan().can/limit`
  (`lib/api/plan.ts`) o `PlanGate`, nunca por el nombre. Precios y límites son marcadores.
  El selector de plan de `/cuenta/plan` solo existe con `npm run dev`.
- Estrategias y últimas 5 pruebas en localStorage (`lib/api/library.ts`); lo importado se valida
  con `features/laboratorio/parse.ts`.
- Pendiente de definir: precios, límites, duraciones, lecciones gratis (hoy 3, provisional) y la
  lista de mercados "próximamente". Pendiente de revisión experta: textos de lecciones, glosario y
  `/que-es-el-trading`.
- Bitácora en `lib/api/discipline.ts` (racha con 1 escudo, límites del día) y calendario de
  EJEMPLO detrás de `lib/api/calendar.ts`.
- Sesión y contador SIMULADOS en `lib/api` (localStorage); las rutas privadas van en `app/(panel)/` y sin sesión mandan a `/empezar`.
- Nombres y textos de marca en `lib/brand.ts`; tokens de diseño en `app/globals.css`.
- El Laboratorio usa la API real; si no responde muestra `lib/mocks/backtest.ts` como "datos de ejemplo".
- Antes de dar algo por terminado: `npm run format:check`, `lint`, `test`, `build` y `typecheck`
  (el CI corre los mismos).

## Arquitectura (ver `docs/ARCHITECTURE.md`)
Monolito modular en capas. Dependencias hacia adentro: `api -> application -> domain`.
- `domain/`: lógica pura. NO importa FastAPI, base de datos ni archivos.
- `application/`: casos de uso, DTOs y puertos (contratos).
- `infrastructure/`: implementaciones (CSV, datos sintéticos; luego Postgres, Redis).
- `api/`: endpoints sin lógica de negocio.
Las estrategias son datos JSON: el mismo evaluador servirá para backtesting, alertas y el
guardián de psicotrading.

## Reglas del motor que NO se deben romper
1. Señal al cierre de una vela, ejecución en la apertura de la siguiente (sin mirar el futuro).
2. Spread, deslizamiento y comisión se cobran en cada operación.
3. Si stop y objetivo se tocan en la misma vela, gana el stop.
4. Una posición a la vez.
5. Riesgo por operación con tope de 5 %.
Todo cambio de comportamiento del motor necesita una prueba nueva en `backend/tests/`.

## Comandos
- Docker: `docker compose up --build` (API en http://localhost:8000/docs)
- Local: `make install`, `make test`, `make lint`, `make run`
- Antes de dar algo por terminado: `make lint` y `make test` deben pasar.

## Convenciones
- Python 3.12, ruff (línea máx. 100), pytest. Tipos en todas las funciones públicas.
- Código y nombres en inglés; textos al usuario, docs y comentarios en español.
- Agregar un instrumento: `domain/instruments.py`. Un indicador: `domain/indicators.py` + `IndicatorName`
  en `domain/rules.py`. Una fuente de datos: implementar `MarketDataProvider` y registrarla en
  `infrastructure/data/factory.py`.
- No cambiar la arquitectura ni reescribir módulos sin explicar por qué antes.

## Qué sigue (en este orden)
1. (HECHO) Front mínimo (Next.js + TypeScript) en `frontend/`: formulario para armar la estrategia,
   resultados (métricas, curva de capital, operaciones), avisos y disclaimer visibles.
   Debe consumir la API existente sin cambiar el motor. Habilitar CORS para http://localhost:3000
   (ya está en la configuración por defecto).
2. Datos reales de XAUUSD y NAS100 en `data/` (formato `SIMBOLO_TIMEFRAME.csv`, ver `data/README.md`)
   y calibrar costos con el bróker de la hermana del dueño (trader profesional).
3. Usuarios y planes (PostgreSQL + SQLAlchemy 2 + Alembic), diario de operaciones, calculadora de riesgo.
4. Cola de backtests (Redis + worker) con topes por plan.
5. Explicaciones con IA (API de Claude) con tope de uso por plan. La API se paga aparte del plan Pro.
6. Curso en texto (revisado por la hermana trader), luego videos, calendario económico y psicotrading.
Despliegue: local con Docker; después Railway para una beta cerrada.

## Sobre quien trabaja contigo
Desarrollador con conocimiento de backend, habla español colombiano informal. Va de a poco y
cuida los tokens: pasos cortos, un paso a la vez, respuestas concisas. Si algo falla, pedí el
mensaje de error completo antes de proponer cambios. Si no estás seguro de algo (leyes,
costos, límites), decilo en vez de inventar.
