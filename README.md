# Trading Lab

Laboratorio educativo donde una persona prueba su estrategia de trading con datos históricos
antes de arriesgar dinero real. Primera versión: **oro (XAUUSD) y Nasdaq 100 (NAS100)**.

> Herramienta educativa. No da señales de compra/venta ni asesoría de inversión.

## Arrancar en local

```bash
# Opción A: Docker (un comando)
docker compose up --build        # API en http://localhost:8000/docs

# Opción B: Python 3.12
make install
make test
make run                         # API en http://localhost:8000/docs
```

Probar un backtest con la estrategia de ejemplo:

```bash
curl -X POST http://localhost:8000/backtests/run \
  -H "Content-Type: application/json" -d @examples/ema_cross.json
```

Sin archivos en `data/` la API usa **datos sintéticos** y lo avisa en la respuesta
(sus resultados no significan nada). Para datos reales, ver `data/README.md`.

## Estructura

```
backend/src/tradinglab/
  domain/          reglas de negocio puras: instrumentos, indicadores, DSL de reglas,
                   estrategia, riesgo, motor de backtesting y métricas
  application/     casos de uso, DTOs y puertos (contratos)
  infrastructure/  implementaciones: lectura de CSV, datos sintéticos
  api/             endpoints HTTP (FastAPI), sin lógica de negocio
docs/              ARCHITECTURE.md, PRODUCT_SPEC.md, ROADMAP.md
examples/          estrategias de ejemplo en JSON
```

El front (Next.js) está en `frontend/`: `docker compose up --build` lo deja en
http://localhost:3000. Ver `frontend/README.md`.

Más detalle en `docs/ARCHITECTURE.md`. Qué sigue, en `docs/ROADMAP.md`.
