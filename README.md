# Landing de Álvaro García

Landing estática de una página para presentar tratamientos, tarifas y formas de
contacto. Las reservas se inician mediante enlaces a WhatsApp.

Sitio público: [alvarogarciaosteopata.es](https://alvarogarciaosteopata.es/).

## Tecnologías

- Astro 7 y TypeScript
- Tailwind CSS 4
- CSS y `IntersectionObserver` nativos para movimiento opcional (sin librería de animación)
- Vitest, ESLint y Prettier para validación
- Netlify para despliegue (`dist/`)

Las fuentes WOFF2 se alojan en `public/fonts/` y sus licencias OFL están en el
mismo directorio. La fuente Hanzi contiene solo los caracteres usados por la
identidad actual.

## Requisitos

- Node.js `>=22.23.4` (CI/despliegue: `22.24.0`)
- npm

## Empezar

```bash
npm ci
npm run dev
```

El servidor local muestra la dirección disponible (por defecto,
`http://localhost:4321`).

## Comprobaciones

```bash
npm audit
npm run format:check
npm run lint
npm run check
npm test
npm run build
```

`npm run preview` sirve localmente el resultado generado en `dist/`. La misma
secuencia de validación se ejecuta en GitHub Actions.

## Mapa del repositorio

- `src/pages/`: página principal y endpoints de sitemap/robots.
- `src/layouts/`: documento HTML, metadatos y scripts compartidos.
- `src/components/`: chrome global, secciones y primitivas UI.
- `src/assets/`: originales no publicados que se conservan para posible uso futuro.
- `src/data/`: tratamientos, tarifas y testimonios.
- `src/lib/`: configuración del sitio y enlaces/mensajes de WhatsApp.
- `src/scripts/`: comportamiento de navegador.
- `src/styles/`: tokens y estilos base.
- `public/`: favicon, imágenes y subconjuntos de fuentes locales.

## Documentación

- [`AGENTS.md`](./AGENTS.md): mapa, convenciones y validaciones para agentes y
  colaboradores.
- [`ARCHITECTURE.md`](./ARCHITECTURE.md): módulos y flujo de datos.
- [`DESIGN.md`](./DESIGN.md): tokens, componentes y criterios visuales.
- [`CONTRIBUTING.md`](./CONTRIBUTING.md): flujo de cambios y revisión.

Contacto, navegación, metadatos y dominio canónico se mantienen en
`src/lib/site.ts`; `SITE.url` alimenta canonical, `robots.txt` y sitemap. No
cambies afirmaciones comerciales, testimonios ni datos personales sin una fuente
confirmada.

## Autoría

Desarrollo web: [aleixofdezcuevas.es](https://aleixofdezcuevas.es/).
