# Arquitectura

## Principios
1. **Monolito modular.** Un solo servicio desplegable, con módulos de fronteras claras.
   Se separa en servicios solo si un módulo lo exige (por ejemplo, el worker de pruebas).
2. **Dominio puro.** `domain/` no importa FastAPI, base de datos ni archivos. Se prueba solo.
3. **Dependencias hacia adentro.** `api → application → domain`; la infraestructura
   implementa los puertos que define `application`.
4. **Estrategias como datos.** El usuario define reglas en JSON (DSL en `domain/rules.py`).
   El mismo evaluador sirve para backtesting, alertas en vivo y el guardián de psicotrading.

## Decisiones

| Tema | Decisión | Por qué |
|---|---|---|
| Lenguaje backend | Python 3.12 | Ecosistema de datos (pandas/numpy), un solo lenguaje para API y motor |
| API | FastAPI + Pydantic v2 | Validación y documentación automática (`/docs`) |
| Motor | Evaluación vectorizada de señales + bucle de gestión de posición | Rápido y fácil de auditar |
| Datos | Puerto `MarketDataProvider` | Cambiar CSV por MT5 o un proveedor pago sin tocar el motor |
| Base de datos (fase 2) | PostgreSQL + SQLAlchemy 2 + Alembic | Estándar, migraciones versionadas |
| Cola (fase 2) | Redis + worker (por ejemplo arq o RQ) | Backtests pesados fuera del request |
| Front (fase 2) | Next.js + TypeScript | SSR para landing/SEO y app en el mismo proyecto |
| Empaquetado | Docker + docker-compose | Local = producción; el salto a Railway es subir los mismos contenedores |

Las versiones exactas quedan fijadas al crear cada servicio (lockfile); revisar la última estable en ese momento.

## Cómo se extiende sin refactorizar

- **Nuevo instrumento:** agregarlo en `INSTRUMENTS` (`domain/instruments.py`) y sus datos en `data/`.
- **Nuevo indicador:** función en `domain/indicators.py`, registrarla y sumar su nombre a `IndicatorName`.
- **Nuevo operador o condición:** `domain/rules.py`.
- **Nueva fuente de datos:** implementar `MarketDataProvider` en `infrastructure/` y elegirla en `factory.py`.
- **Backtests asíncronos:** el caso de uso ya es una función pura; el endpoint pasa de ejecutarlo
  a encolarlo, sin cambiar el dominio.
- **Alertas y guardián de psicotrading:** reutilizan `evaluate()` y `domain/risk.py`.
- **Usuarios, planes y cuotas:** nuevo módulo en `application/` + tablas; los límites de IA y de
  backtests por plan se aplican en los casos de uso.

## Reglas del motor (anti-resultados engañosos)
Ejecución en la apertura de la vela siguiente, costos en cada operación, stop prioritario sobre
objetivo en la misma vela, una posición a la vez, riesgo máximo por operación de 5 %, y validación
con tramo reservado (out-of-sample) con aviso de posible sobreajuste.

## Límites conocidos de esta versión
- Costos de instrumentos de ejemplo: calibrar con el bróker.
- Una posición a la vez; sin reversas ni escalado.
- Backtest síncrono, sin autenticación ni base de datos.
- Sin conexión a brókers ni ejecución de órdenes (a propósito).

## Guardarraíles de producto
Sin señales de "compre ahora", sin prometer ganancias, sin enlaces de afiliados a brókers,
aviso de riesgo visible. Consultar a un abogado financiero antes de abrir al público.
