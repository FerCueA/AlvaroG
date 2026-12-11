# Contribuir

## Preparación

Instala Node.js `>=22.23.4` y npm. Desde la raíz:

```bash
npm ci
npm run dev
```

## Cambios

1. Revisa `AGENTS.md`, `ARCHITECTURE.md` y, si afecta a la interfaz, `DESIGN.md`.
2. Haz un cambio pequeño que mantenga rutas, contratos y contenido existente.
3. Añade o actualiza pruebas cuando cambie lógica; no añadas un framework de UI
   para probar una página que se genera como HTML estático.
4. Actualiza la documentación correspondiente en el mismo cambio.
5. Ejecuta las comprobaciones antes de abrir una pull request:

   ```bash
   npm audit
   npm run format:check
   npm run lint
   npm run check
   npm test
   npm run build
   ```

Para cambios visuales, comprueba los seis rangos responsive y la navegación con
teclado. No publiques ni cambies ramas remotas como parte de una contribución
local.

## Pull requests

Describe el motivo, el alcance y las pruebas ejecutadas. No incluyas datos
comerciales sin verificar, secretos ni atribuciones automáticas de asistentes.
No ocultes información veraz que ya forme parte del proyecto.
