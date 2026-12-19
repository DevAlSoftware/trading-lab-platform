# Datos históricos

Poné acá los CSV con nombre `SIMBOLO_TIMEFRAME.csv`, por ejemplo `XAUUSD_H1.csv` o `NAS100_H1.csv`.

Se aceptan exportaciones del MT5 (columnas `<DATE> <TIME> <OPEN> <HIGH> <LOW> <CLOSE> ...`)
o CSV con `time,open,high,low,close`. En MT5 se exportan desde el panel de símbolos, pestaña
de barras (la ruta exacta puede variar según la versión).

Si no hay archivo, la API usa datos **sintéticos** y lo avisa en la respuesta.
Los datos sintéticos sirven para probar la plataforma, no para evaluar estrategias reales.
