# Guía de trabajo

Lee `ARCHITECTURE.md` antes de cambiar la estructura y `DESIGN.md` antes de
modificar la interfaz. Mantén los cambios pequeños, revisables y compatibles con
las rutas y el comportamiento actuales.

## Mapa y fuentes de verdad

- `src/pages/`: rutas y composición de la página.
- `src/layouts/`: documento HTML, metadatos y arranque de scripts.
- `src/components/layout/`: cabecera, navegación móvil y footer.
- `src/components/sections/`: bloques de la landing.
- `src/components/ui/`: primitivas que se reutilizan.
- `src/assets/`: archivos fuente no publicados; comprueba antes de moverlos o borrarlos.
- `src/data/`: tratamientos, tarifas y testimonios.
- `src/lib/site.ts`: identidad, datos de contacto, redes, navegación y metadatos.
- `SITE.url` en `src/lib/site.ts` es la fuente de verdad del dominio público.
- `src/lib/whatsapp.ts`: textos y URL de WhatsApp; no construyas `wa.me` a mano.
- `src/scripts/`: comportamiento de navegador.
- `src/styles/global.css`: tokens y estilos globales.
- `public/`: imágenes, favicon y fuentes con sus licencias.

No dupliques datos ni crees capas, componentes o abstracciones para un único uso.
Mantén la documentación actual en la raíz y actualiza el documento pertinente
cuando cambien arquitectura, diseño o comandos.

## Límites

- No inventes ni reformules afirmaciones del negocio, tarifas, testimonios,
  credenciales, enlaces o resultados. Si falta una fuente fiable, pide
  confirmación.
- No cambies rutas, datos públicos o acciones existentes sin una razón clara.
- No añadas dependencias ni actualizaciones mayores sin explicar el coste y el
  impacto. No cambies de framework ni añadas funciones, agentes o integraciones
  de IA al producto sin solicitud explícita.
- No añadas atribuciones automáticas de IA a commits o publicaciones; conserva
  la información veraz que ya forme parte del proyecto.
- No hagas commits ni `push` salvo petición expresa.
- Respeta `DESIGN.md`: reutiliza tokens y componentes, conserva la identidad
  visual y no conviertas las secciones en rejillas de tarjetas.
- Canonical, Open Graph y sitemap deben derivar de `SITE.url`; no dupliques ni
  inventes el dominio en páginas o endpoints.
- Si se añade una ruta pública, actualiza `src/pages/sitemap.xml.ts` y comprueba
  canonical, sitemap y `robots.txt` en la build.

## Comprobaciones

Requisito de ejecución: Node.js `>=22.23.4` (CI/despliegue usan `22.24.0`);
instala dependencias con `npm ci`. Los comandos definidos en `package.json` son:

```bash
npm audit
npm run format:check
npm run lint
npm run check
npm test
npm run build
```

Para cambios visuales, revisa teclado, foco, movimiento reducido, desbordamiento
y los rangos `<640`, `640–767`, `768–1023`, `1024–1279`, `1280–1535` y `>=1536`.
Comprueba también enlaces internos y assets afectados.

No ejecutes `npm run format` para validar: modifica archivos. Úsalo solo cuando
se requiera formatear el proyecto y revisa después el diff completo.
