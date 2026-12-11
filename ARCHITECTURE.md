# Architecture

Cómo está construido el proyecto. Para el aspecto visual, ver `DESIGN.md`; para
las reglas de trabajo, `AGENTS.md`.

## Overview

Landing **estática** con una página visible (`/`) para Álvaro García (medicina
china y terapia manual a domicilio), además de endpoints de publicación
(`robots.txt` y `sitemap.xml`). No hay backend, base de datos ni autenticación:
las reservas se inician por enlaces profundos de **WhatsApp** (`wa.me`).

Astro genera HTML estático en build; no se hidrata ningún framework en cliente.
`src/scripts/motion.ts` usa `IntersectionObserver` para revelar marcadores y
elementos visuales; las transiciones viven en CSS. El scroll de anclas usa
`scroll-behavior` nativo. No se envían librerías de animación al navegador y el
contenido permanece visible si el observer no está disponible o se reduce el
movimiento.

## Tech Stack

| Capa       | Tecnología                                    |
| :--------- | :-------------------------------------------- |
| Framework  | Astro 7 (output estático)                     |
| Estilos    | Tailwind CSS 4 vía `@tailwindcss/vite`        |
| Tokens     | CSS custom properties en `@theme`             |
| Movimiento | CSS, `IntersectionObserver` y scroll nativo   |
| Lenguaje   | TypeScript (strict, `astro/tsconfigs/strict`) |
| Calidad    | Vitest + ESLint (flat) + Prettier             |
| Despliegue | Netlify (`netlify.toml`), carpeta `dist/`     |

## Project Structure

```
src/
├── assets/          # Originales no publicados
├── components/
│   ├── layout/      # Chrome de la página: Header, Footer, MobileNav
│   ├── sections/    # Secciones de la landing (una por bloque de la página)
│   └── ui/          # Primitivas reutilizables: Icon, SectionHeading, WhatsAppButton
├── data/            # Contenido editable: services.ts, plans.ts, testimonials.ts
├── layouts/         # Layout.astro (documento HTML + scripts de página)
├── lib/             # Configuración y helpers de dominio
│   ├── site.ts      # SITE (incluye URL oficial), PHONE_TEL, NAV_ITEMS
│   └── whatsapp.ts  # Mensajes y whatsappUrl() (dominio WhatsApp)
├── pages/           # index.astro, sitemap.xml.ts, robots.txt.ts
├── scripts/         # Comportamiento de cliente reutilizable (motion.ts)
└── styles/          # global.css (tokens del design system + clases base)
```

Reglas de organización:

- **Una sección nueva de la página** → `components/sections/`.
- **Chrome global** (nav, footer) → `components/layout/`.
- **Primitiva reutilizable y agnóstica al negocio** → `components/ui/`.
- **Contenido/copy editable** → `data/` (una constante por archivo).
- **Config/valores fijos del sitio** → `lib/site.ts`.
- **Lógica de dominio reutilizable** → `lib/` (p. ej. `whatsapp.ts`).
- **Comportamiento de cliente** → `scripts/` (funciones exportadas, sin estado global).
- **Estilos** → tokens en `global.css`; los estilos locales de un componente van en
  su `<style>` cuando son de un solo componente (p. ej. el marcador).

No crear carpetas vacías ni capas (features, providers, services, hooks) que el
tamaño real del proyecto no justifica.

## Frontend Architecture

- **Pages** (`pages/index.astro`): componen las secciones en orden. No contienen
  lógica: solo imports y composición.
- **SEO endpoints** (`pages/sitemap.xml.ts`, `pages/robots.txt.ts`): rutas estáticas
  generadas desde `SITE.url`, sin plugin adicional.
- **Layouts** (`layouts/Layout.astro`): documento HTML, metadatos (desde `SITE`),
  import de estilos y arranque de los scripts de página. No contiene lógica de
  animación inline (delegada a `scripts/motion.ts`).
- **Components**: ver "Component Architecture".
- **Data**: módulos que exportan arrays tipados; el markup solo los recorre.
- **Lib**: constantes (`site.ts`) y helpers de dominio (`whatsapp.ts`).
- **Scripts**: funciones de comportamiento exportadas, invocadas desde el layout.
- **Styles**: `global.css` define tokens (`@theme`) y clases base
  (`.shell`, `.eyebrow`, `.seal`, `.btn*`, `.link-arrow`, `.img-ink`).

No hay **hooks** ni **providers**: no se usa ningún framework de UI en cliente, así
que no aplican. Se documenta la ausencia para evitar carpetas artificiales.

`SITE.url` es la fuente de canonical, Open Graph, `robots.txt`, sitemap y los datos
`WebSite` de JSON-LD. Al añadir páginas públicas, actualizar `sitemap.xml.ts`.

## Validation and CI

`src/lib/whatsapp.test.ts` cubre enlaces y mensajes de WhatsApp; `src/styles/contrast.test.ts`
verifica las combinaciones de tokens de color usadas para texto. Ambos usan Vitest.
`npm audit`, `npm run check`, `npm run lint`, `npm run format:check`, `npm test`
y `npm run build` se ejecutan en `.github/workflows/quality.yml` para pushes y
pull requests. El despliegue estático sigue configurado en `netlify.toml`.

## Component Architecture

Cinco tipos, de más genérico a más específico:

| Tipo            | Ubicación              | Ejemplos                                                            | Regla                                                                        |
| :-------------- | :--------------------- | :------------------------------------------------------------------ | :--------------------------------------------------------------------------- |
| UI primitives   | `components/ui/`       | `Icon`, `SectionHeading`, `WhatsAppButton`                          | Gestos genéricos, sin lógica de negocio. Reutilizables en cualquier sección. |
| Layout          | `components/layout/`   | `Header`, `Footer`, `MobileNav`                                     | Chrome global; siempre presente en la página.                                |
| Section         | `components/sections/` | `Hero`, `Manifesto`, `Treatments`, `Pricing`, `Testimonials`, `Cta` | Un bloque de la página; compone primitivas y datos.                          |
| Data            | `data/`                | `services`, `plans`, `testimonials`                                 | Contenido tipado, sin presentación.                                          |
| Client behavior | `scripts/`             | `motion`                                                            | Efectos de navegador, sin JSX/markup.                                        |

Secciones como `Treatments` o `Pricing` renderizan sus filas en un bucle dentro
del propio archivo (el markup de una fila es pequeño y se usa en un solo lugar);
no se han extraído componentes por fila para evitar abstracción sin reutilización
real. Si una fila creciera o se reutilizara en otro sitio, se extraería.

## Data Flow

En build, Astro resuelve todo en servidor:

```
data/* (contenido)  +  lib/site.ts (config)  +  lib/whatsapp.ts (helpers)
        ↓
components/ui  ←  components/sections  ←  pages/index.astro  →  layouts/Layout.astro
        ↓
HTML estático (dist/)
```

En cliente no hay fetching: el navegador solo ejecuta `scripts/motion.ts` para
revelar elementos visuales al entrar en pantalla. El scroll de anclas lo gestiona
el navegador. Los enlaces de WhatsApp se calculan en build; al hacer clic no hay
llamada a nuestra app, se abre `wa.me`.

## State Management

No hay estado global ni almacenamiento en cliente. El único estado es efímero y
vive en el DOM:

- Clases de estado puramente CSS (`.is-visible` en reveals y marcadores).
- Atributos de datos leídos por el script (`[data-reveal]`, `[data-meridian]`).

No se introduce ningún store mientras no exista interacción que lo requiera.

## API Layer

No existe backend ni cliente HTTP. La única integración externa de negocio es
**WhatsApp** por enlace profundo, encapsulada en `lib/whatsapp.ts`. Las fuentes
tipográficas son estáticas y locales en `public/fonts/`, con licencia OFL:

- `WHATSAPP_MESSAGES` centraliza los textos (`reservation`, `treatment(title)`, `plan(name)`).
- `whatsappUrl(message?)` construye la URL codificada.

Regla: ningún componente debe componer URLs de `wa.me` ni repetir el número; usar
`whatsappUrl()` y, para el copy, `WHATSAPP_MESSAGES`. El número vive en `SITE.whatsappNumber`.

## Architectural Rules

1. **Separación datos / config / dominio / presentación.** El markup no define
   contenido (`data/`) ni credenciales/contacto (`lib/site.ts`) ni construye URLs
   (`lib/whatsapp.ts`).
2. **Una responsabilidad por componente.** Ningún componente llama a APIs,
   transforma datos complejos y renderiza grandes bloques a la vez.
3. **Lógica de cliente en `scripts/`**, no inline en el layout.
4. **Estilos centralizados.** Colores, tipografía, spacing, radius y sombras son
   tokens de `global.css`; los valores sueltos están prohibidos.
5. **Reutilizar antes de crear.** Buscar en `ui/`, `layout/` y `lib/` antes de
   añadir un componente o helper nuevo.
6. **Rutas y contenido público estables.** Cambiar estructura no debe alterar la
   URL (`/`) ni los datos mostrados.
7. **Documentación viva.** Un cambio que altere arquitectura, estructura, diseño o
   convenciones actualiza el `.md` correspondiente en el mismo cambio.
8. **Sin sobreingeniería.** No añadir capas (features, services, hooks, stores)
   sin una necesidad real del producto.

## Technical Debt

Deuda conocida y aceptada (ver también la sección equivalente en `DESIGN.md`):

1. **Una sola ruta.** No existen `features/`; si el producto crece (varias
   páginas, reservas reales), habrá que introducir esa separación.
2. **Contenido por confirmar.** Las tarifas y el plan recomendado necesitan
   confirmación del propietario antes de publicar; los hanzi requieren revisión
   nativa y las imágenes actuales son de stock; ver `DESIGN.md`.
3. **Override de auditoría.** `css-what@8.1.0` corrige el aviso en la cadena
   `Astro → SVGO → css-select@6`; npm espera `css-what@7`, así que se probó también
   una optimización SVG antes de mantener el override. Revalidarlo al actualizar
   Astro o SVGO.
4. **Responsive manual.** No hay pruebas de regresión visual automatizadas; los
   seis rangos se verifican manualmente.
5. **Subconjunto Hanzi.** `public/fonts/noto-serif-sc-hanzi-subset.woff2` contiene
   los caracteres decorativos actuales; actualiza el subset y su lista Unicode al
   añadir otros.
6. **Imagen fuente archivada.** `src/assets/hero-original.png` conserva el PNG
   original. `public/images/hero.jpg` mantiene la URL pública con un JPEG
   optimizado de 140 KB; la página no lo referencia.
