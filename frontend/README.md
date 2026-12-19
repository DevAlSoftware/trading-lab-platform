# Front de Trading Lab

Necesita la API corriendo en http://localhost:8000 (ver el README de la raíz).

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck
npm run build
```

La API solo acepta por CORS el origen `http://localhost:3000`.
Cada bloque de condiciones es una lista plana ("todas" o "alguna"); los grupos anidados que
soporta la API todavía no se pueden armar desde acá.
