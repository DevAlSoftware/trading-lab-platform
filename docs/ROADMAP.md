# Roadmap

## Fase 1 — Motor y API (esta entrega)
- [x] Instrumentos XAUUSD y NAS100 con costos configurables
- [x] DSL de reglas, indicadores SMA/EMA/RSI/ATR
- [x] Motor con costos, stop/objetivo, tamaño por riesgo y tramo de validación
- [x] API: `/backtests/run`, `/instruments`, `/indicators`, `/health`
- [x] Pruebas automáticas, Docker, CI
- [ ] Cargar datos reales de XAUUSD y NAS100 y calibrar costos
- [ ] Contrastar resultados con una herramienta conocida (por ejemplo, TradingView)

## Fase 2 — Producto mínimo
- [ ] Front (Next.js): landing con demo, constructor de estrategias, informe de resultados
- [ ] Usuarios y planes (PostgreSQL), diario de operaciones, calculadora de riesgo
- [ ] Cola de backtests (Redis + worker) y topes por plan
- [ ] Explicaciones con IA (API de Claude, con tope de uso por plan)
- [ ] Curso inicial en texto, revisado por una trader profesional

## Fase 3 — Contexto y disciplina
- [ ] Calendario económico y noticias (verificar licencias del proveedor)
- [ ] Más instrumentos
- [ ] Reglas de psicotrading (límites diarios y enfriamiento)

## Fase 4 — Alertas y confirmación
- [ ] Alertas basadas en las reglas del usuario, con confirmación en cada operación
- [ ] Conexión con MT5 (Expert Advisor del lado del usuario)
- [ ] Revisión legal previa

## Fase 5 — Comunidad y contenido
- [ ] Videos animados, historia con personaje, retos y ranking de disciplina
