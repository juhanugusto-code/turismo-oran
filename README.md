# Portal Oficial de Turismo — San Ramón de la Nueva Orán

Official static tourism web portal for the **Gerencia de Turismo — Municipalidad de San Ramón de la Nueva Orán** (Salta, Argentina).

Built with **Astro 5**, **Tailwind CSS v4**, and **TypeScript (strict)** to deliver an ultra-fast, mobile-first, zero-backend editorial experience ready for static hosting (GitHub Pages via GitHub Actions, Netlify Drop, Cloudflare Pages, or municipal servers).

---

## Architecture & Project Structure

```text
├── .github/workflows/
│   └── deploy.yml               # Automated GitHub Pages CI/CD deployment on push to main
├── public/
│   ├── _redirects               # Netlify static routing rules
│   └── images/oran/             # Optimized WebP photography and brand logos
├── src/
│   ├── components/
│   │   ├── Header.astro               # Sticky top bar + mobile floating bottom dock
│   │   ├── HeroSection.astro          # Editorial destination hero + key metrics
│   │   ├── IdentitySection.astro      # Colonial history (1794), timeline & 4 pillars
│   │   ├── CityTourSection.astro      # 6-stop interactive City Tour & El Cedral
│   │   ├── BirdwatchingSection.astro  # Flagship #1 national birdwatching field guide
│   │   ├── EventsSection.astro        # Signature annual cultural calendar
│   │   ├── DirectorySection.astro     # Filterable tourism services directory
│   │   ├── GallerySection.astro       # Bento photography showcase + fullscreen lightbox
│   │   └── ContactFooter.astro        # Official office, WhatsApp, maps & social hub
│   ├── data/
│   │   ├── types.ts             # Strict TypeScript domain interfaces
│   │   ├── site.ts              # Official contact, identity, milestones & pillars
│   │   ├── cityTour.ts          # 6 City Tour stops & 8 regional artisan products
│   │   ├── birds.ts             # eBird metrics, ecoregions, 7 AICAS, 12 families, 24 birds
│   │   ├── events.ts            # 5 signature cultural events
│   │   ├── directory.ts         # Restaurants, hotels, culture/nightlife & adventure
│   │   └── gallery.ts           # Curated photography metadata & aspect ratios
│   ├── layouts/BaseLayout.astro # SEO metadata, Open Graph, JSON-LD & scroll reveal
│   ├── pages/index.astro        # Main single-page composition
│   ├── styles/global.css        # Yungas & Lapacho design tokens and utilities
│   └── utils/paths.ts           # Subpath BASE_URL & absolute OpenGraph URL helpers
└── tests/
    ├── data-integrity.test.ts   # Domain data & local WebP asset integrity suite
    └── build-output.test.ts     # Post-build dist/ HTML & asset verification suite
```

---

## Development & Verification Commands

```bash
# Install dependencies
npm install

# Local development server
npm run dev

# Build static production output into dist/
npm run build

# Run TypeScript & Astro strict type-check
npx astro check

# Run full Vitest suite (data integrity + build output)
npm test
```

---

## Guía de actualización de contenidos (Gerencia de Turismo)

Todo el contenido del portal está separado del diseño en archivos de datos dentro de `src/data/`. Para sumar nueva información no es necesario modificar el diseño ni los componentes visuales:

1. **Agregar una nueva imagen**:
   - Optimizar la foto en formato `.webp` y guardarla en `public/images/oran/` (usando nombres en minúsculas y guiones, por ejemplo `mi-nuevo-lugar.webp`).
   - Referenciarla en los archivos de datos como `/images/oran/mi-nuevo-lugar.webp`.
2. **Guía Oficial Municipal vs. tarjetas comerciales locales (`ENABLE_LOCAL_COMMERCIAL_CARDS`)**:
   - Por defecto, `ENABLE_LOCAL_COMMERCIAL_CARDS = false` en `src/data/directory.ts` presenta las 4 tarjetas puente hacia los padrones oficiales verificados en `oran.gob.ar` (`OFFICIAL_MUNICIPAL_PORTALS`: Hoteles y Alojamientos, Gastronomía y Sabores, Viví la Noche, y Transporte/Quinchos), manteniendo activas dentro del portal las subpestañas de **Cultura y Patrimonio** y **Aventura y Naturaleza**.
   - Todos los registros comerciales locales de `DIRECTORY_ITEMS` (`noche`, `gastronomia`, `alojamientos`, `cultura` y `aventura`) permanecen preservados en `src/data/directory.ts`: cambiar `export const ENABLE_LOCAL_COMMERCIAL_CARDS = true;` vuelve a habilitar de inmediato las tarjetas comerciales propias de noche, gastronomía y alojamientos sin perder datos.
   - Para sumar nuevos espacios culturales, de aventura o futuros comercios locales, editar `src/data/directory.ts` dentro de `DIRECTORY_ITEMS` con `category`: `'noche' | 'cultura' | 'gastronomia' | 'alojamientos' | 'aventura'`.
3. **Sumar o actualizar especies de aves, AICAS o métricas de eBird**:
   - Editar `src/data/birds.ts` (`BIRDWATCHING_METRICS`, `AICA_SITES`, `BIRD_FAMILY_STATS` o `FEATURED_BIRDS`).
4. **Actualizar postas del City Tour o productos del Paseo de Artesanos**:
   - Editar `src/data/cityTour.ts` (`CITY_TOUR_STOPS` o `ARTISAN_PRODUCTS`).
5. **Sumar eventos o fiestas del calendario anual**:
   - Editar `src/data/events.ts` (`CULTURAL_EVENTS`).
6. **Agregar fotos a la galería**:
   - Editar `src/data/gallery.ts` (`GALLERY_PHOTOS`) indicando `aspect`: `'landscape' | 'portrait' | 'wide' | 'square'`.
7. **Actualizar teléfonos, dirección o redes oficiales**:
   - Editar `src/data/site.ts` (`OFFICIAL_CONTACT`).

---

## Despliegue automático en GitHub Pages (`main`)

El repositorio incluye el flujo oficial `.github/workflows/deploy.yml` para publicar automáticamente cada actualización enviada a la rama `main`:

1. En GitHub, abrir **Settings → Pages** y seleccionar **Build and deployment → Source: GitHub Actions** (una sola vez).
2. Cada `git push origin main` (o ejecución manual desde la pestaña **Actions**) compila el sitio estático inyectando automáticamente `ASTRO_SITE` (`origin`) y `ASTRO_BASE` (`/<repositorio>` o `/` si se configura un dominio propio) mediante `actions/configure-pages@v5`.
3. Todas las imágenes en `/images/oran/**` se resuelven con `withBase()` sin enlaces rotos en subrutas, y la miniatura OpenGraph (`og-whatsapp-turismo.jpg`) se emite con URL absoluta `https://...` para garantizar vistas previas inmediatas al compartir por WhatsApp.

---

## Despliegue manual en Netlify Drop

El portal genera un sitio 100 % estático sin servidor ni base de datos:

1. Ejecutar en la terminal:
   ```bash
   npm run build
   ```
2. Verificar que se haya generado la carpeta `dist/` (y opcionalmente correr `npm test` para validar enlaces e imágenes).
3. Abrir [https://app.netlify.com/drop](https://app.netlify.com/drop) en el navegador.
4. Arrastrar y soltar la carpeta **`dist/`** completa sobre el área de carga de Netlify Drop.
5. En pocos segundos el portal quedará publicado y listo para compartir.
