# ODD Feature: Portal Web Oficial — Gerencia de Turismo de Orán (`portal-turismo-oran`)

- **Repository Locator**: `odd/tasks/portal-turismo-oran.md`
- **Engram Topic**: `odd/portal-turismo-oran/tasks`
- **Delivery Strategy**: `single-pr` (greenfield static portal targeting manual `dist/` upload to Netlify Drop; forecasted ~1,600 authored lines across 4 cohesive work-unit commits on `feat/portal-turismo-oran`)
- **Running Authored Line Count**: `0`

## Objective

Design and build an editorial, mobile-first, production-ready static tourism web portal for **Gerencia de Turismo — Municipalidad de San Ramón de la Nueva Orán (Salta, Argentina)** that outperforms the existing municipal `/turismo/` WordPress section in visual identity, speed, storytelling, mobile ergonomics, and future scalability, producing a ready-to-upload `dist/` bundle for Netlify Drop.

## Problem & Why

The current `oran.gob.ar/turismo/` page is a generic WordPress/Elementor directory embedded inside an administrative municipal portal. It lacks editorial identity, mobile polish, structured storytelling for the official **City Tour — Casco Histórico** brochure, and dedicated coverage of Orán's flagship national differentiator (**#1 birdwatching department in Argentina with 479 eBird species and 7 AICAS**). Furthermore, raw local photography in `FOTOS/` includes 8–10 MB camera files that require automated WebP optimization for fast mobile loading, and the architecture must separate content data from UI components so the tourism team can easily add new circuits, hotels, restaurants, events, and natural spots over time.

## Authorized Scope & Constraints

- **Stack**: Astro 5 (static output to `dist/`), Tailwind CSS, TypeScript, Sharp (build/asset optimization), Vitest (data & build verification).
- **Raw Asset Preservation**: Never modify, move, or delete original user files in `FOTOS/`, `MATERIAL/`, or root PNG logos (`LOGO MUNICIAPAL.PNG`, `logo-gerencia-turismo-oran-transparente.png`, `placa-final-turismo-oran-16x9.png`). Generate optimized web derivatives into `public/images/oran/`.
- **Mobile-First & Non-Generic Design**: Bespoke Yungas/Lapacho/Parchment editorial aesthetic (deep rainforest greens, warm cream surfaces, amber-gold accents, lapacho bloom highlights, expressive serif + geometric sans pairing, layered shadows, scroll reveals, and thumb-friendly mobile navigation).
- **Bilingual Birdwatching Support**: Include Spanish common names, scientific Latin names, and English names for featured bird species to serve both domestic visitors and international birdwatchers.
- **Scalability**: Centralize all domain content inside typed modules under `src/data/` with clear documentation in `README.md` for future additions and `dist/` regeneration.

## Tasks Checklist

- [x] **T1 — Project Foundation, Asset Optimization Pipeline & Editorial Design System**
  - **Route**: `delegated` (touches 2+ non-trivial configuration, script, style, and layout files; Writer trigger).
  - **Scope**: Initialize git repository with `.gitignore` (excluding `node_modules/`, `dist/`, `.astro/`, and raw heavy `FOTOS/` + `MATERIAL/` directories from git history while keeping them intact on disk) and branch `feat/portal-turismo-oran`; scaffold Astro + Tailwind CSS + TypeScript + Vitest + Sharp; implement `scripts/optimize-assets.mjs` to generate mobile-optimized `.webp` images and brand logos in `public/images/oran/`; create `src/styles/global.css`, `src/layouts/BaseLayout.astro`, responsive navigation (`Header.astro` + mobile bottom dock), and Netlify configuration (`public/_redirects`).
  - **Applicable Checks**: Asset optimization execution (`npm run optimize:assets`), output size check (`< 300 KB` per optimized WebP card/hero image), TypeScript/Astro check.
  - **Evidence**: Commit `9b5cf1a` on `feat/portal-turismo-oran`. `npm run optimize:assets` -> 20 assets (2811.6 KB total, largest `el-cedral-arroyo.webp` 241.1 KB); `npx astro check` -> 0 errors, 0 warnings; `npm run build` -> 1 page built in 2.38s. Engram mirror pending reconnect.

- [x] **T2 — Scalable Content Architecture & Typed Data Layer (TDD)**
  - **Route**: `delegated` (multi-file typed data architecture + unit test suite; Writer & Preparation triggers).
  - **Scope**: Follow RED -> GREEN TDD with `tests/data-integrity.test.ts` validating data completeness and local image references; implement `src/data/types.ts`, `src/data/site.ts` (official contact at Hipólito Yrigoyen N. 141, `3878-358491`, `turismo@oran.gob.ar`, social links, 1794 colonial history, 4 pillars), `src/data/cityTour.ts` (all 6 Casco Histórico stops + El Cedral & Paseo de Artesanos products), `src/data/birds.ts` (479/520 eBird metrics, UNESCO Yungas Biosphere context, 7 local AICAS + 10 nearby, 12 bird family stats, 24 featured species across Yungueñas/Endémicas, Chaqueñas/Tucán, and Migratorias with Spanish/Scientific/English names), `src/data/directory.ts` (Gastronomía, Alojamientos, Cultura/Noche), and `src/data/events.ts`.
  - **Applicable Checks**: Observed RED then GREEN on `npm test` (`vitest run`).
  - **Evidence**: Commit `6d4effc` on `feat/portal-turismo-oran`. Observed RED (`Cannot find module '@/data/site'`) -> GREEN (`npm test`: 12/12 passed in 1.82s); `npx astro check`: 0 errors, 0 warnings across 15 files.

- [x] **T3 — Hero Showcase, Orán Identity & Interactive 6-Stop City Tour**
  - **Route**: `delegated` (multi-component UI implementation; Writer trigger).
  - **Scope**: Implement `src/components/HeroSection.astro` (immersive visual hero, official Gerencia de Turismo lockup, live destination highlights, mobile-first CTAs), `src/components/IdentitySection.astro` (1794 colonial narrative, cultural quote, 4 interactive pillars: Naturaleza, Historia, Cultura, El Lapacho), and `src/components/CityTourSection.astro` (interactive 6-stop Casco Histórico route explorer with landmark photography, 1816 Cabildo milestone, map links, and dedicated Stop 6 El Cedral + Paseo de Artesanos regional flavors showcase).
  - **Applicable Checks**: `npm test` and `npm run build` clean compilation.
  - **Evidence**: Commit `6402f6e` on `feat/portal-turismo-oran`. `npm test`: 12/12 passed; `npx astro check`: 0 errors, 0 warnings across 18 files; `npm run build`: 1 page built in 925ms.

- [x] **T4 — Birdwatching Flagship Module, Scalable Directory, Lightbox Gallery, Contact Hub & Build Verification**
  - **Route**: `delegated` (multi-component UI assembly + build output tests + docs; Writer trigger).
  - **Scope**: Implement `src/components/BirdwatchingSection.astro` (dark emerald Yungas showcase, 479 eBird `#1 Nacional` metrics, altitudinal Yungas-Chaco ecoregion breakdown, 7 AICAS explorer, family diversity chart, eBird CTA, and client-side filterable/searchable trilingual bird guide), `src/components/DirectorySection.astro` & `src/components/EventsSection.astro` (filterable Gastronomía, Alojamientos, Cultura/Noche, and Eventos tabs), `src/components/GallerySection.astro` (curated Orán photo grid with accessible mobile/keyboard lightbox), `src/components/ContactFooter.astro` (Hipólito Yrigoyen N. 141 tourist office hub, WhatsApp/phone/email/socials, dual institutional logos, how-to-get-there info), `src/pages/index.astro` full integration + scroll-reveal choreography, build verification tests (`tests/build-output.test.ts`), and `README.md` documenting content expansion and Netlify `dist/` deployment.
  - **Applicable Checks**: `npm test`, `npm run build`, `tests/build-output.test.ts` verifying generated `dist/index.html` and asset bundle integrity, and parent visual/DOM spot check.
  - **Evidence**: Commit `bb46ff3` on `feat/portal-turismo-oran`. `npm run build`: 20 assets + 1 static page in 991ms (`dist/` 23 files, 3.11 MB); `npm test`: 16/16 passed (`data-integrity` 12 + `build-output` 4); `npx astro check`: 0 errors, 0 warnings across 24 files.

- [x] **T5 — Embedded PDF Bird Photos Extraction & Visual Species Cards**
  - **Route**: `delegated` (multi-file extraction script, WebP derivatives, typed data, component upgrade, and tests; Writer trigger).
  - **Scope**: Extract all 24 individual bird photos from page 2 of `MATERIAL/Brown and Cream Educational Illustrated Birds Birdwatching Guide Brochure.pdf` using `pymupdf` spatial bounding-box matching against each species caption (zero guessing); convert to crisp lightweight WebP thumbnails (`public/images/oran/birds/<slug>.webp`, `< 80 KB` each); wire `image` onto all 24 `FEATURED_BIRDS` in `src/data/types.ts` and `src/data/birds.ts`; upgrade `src/components/BirdwatchingSection.astro` species cards to showcase each bird's photo with graceful framing + visible `Fotos: eBird.org` attribution; extend `tests/data-integrity.test.ts` and `tests/build-output.test.ts` to validate all 24 bird images exist in `public/` and `dist/`.
  - **Applicable Checks**: `npm run build`, `npm test`, `npx astro check`, and visual spot-check of extracted bird thumbnails.
  - **Evidence**: Commit `1744021` on `feat/portal-turismo-oran`. `python scripts/extract-pdf-birds.py` -> 24 WebP images (3.17–18.58 KB, visually spot-checked 4 species); `npm run build` -> 1.17s; `npm test` -> 17/17 passed; `npx astro check` -> 0 errors, 0 warnings.

- [x] **T6 — Luxury Editorial Overhaul: Tight-Cropped Branding, Official "Orán" Wordmark Hero, Choreographed Motion & 3D Social Contact Hub**
  - **Route**: `delegated` (multi-file visual/animation/asset upgrade across scripts, styles, layout, header, hero, identity, birdwatching, and contact footer; Writer trigger).
  - **Scope**:
    1. Trim transparent dead padding from `logo-gerencia-turismo.webp` in `scripts/optimize-assets.mjs` and extract a crisp transparent white-and-gold `oran-wordmark.webp` ("Orán" lettering from `LOGO MUNICIAPAL.PNG`) for the Hero display headline.
    2. Upgrade `src/components/Header.astro` so the tight-cropped Gerencia de Turismo logo is prominent, sharp, and immediately legible on desktop and mobile.
    3. Upgrade `src/components/HeroSection.astro`: emphasize `"DESCUBRÍ"` in luminous high-contrast editorial typography paired directly with the extracted official `"Orán"` wordmark image, choreographed masked entrance animations, layered scroll parallax, warm ambient sunlight glow, and bespoke luxury framing.
    4. Upgrade `src/styles/global.css`, `src/layouts/BaseLayout.astro`, `IdentitySection.astro`, `BirdwatchingSection.astro`, and `EventsSection.astro` with luxury motion craft: golden scroll-progress indicator, smooth scroll-linked parallax on editorial photos, animated number counters (`1794`, `479`, `520`, `7`), animated bird family progress bars on scroll, subtle 3D tilt + specular spotlight sheen on feature cards, and an editorial destination ticker ribbon between major sections (all respecting `prefers-reduced-motion: reduce`).
    5. Completely redesign `src/components/ContactFooter.astro`: remove the Canva-flyer look and remove the redundant standalone municipal logo (keeping only the prominent tight-cropped Gerencia de Turismo logo), replacing flat social links with rich, glossy, colorful 3D tactile social badges (Instagram, Facebook, TikTok, WhatsApp) and an ultra-refined architectural dark-emerald layout.
    6. Rebuild `dist/` and verify all tests + live preview.
  - **Applicable Checks**: `npm run build`, `npm test`, `npx astro check`, visual spot-check of `logo-gerencia-turismo.webp` and `oran-wordmark.webp`.
  - **Evidence**: Commit `bc50cfe` on `feat/portal-turismo-oran`. `npm run optimize:assets` -> `logo-gerencia-turismo.webp` (900x294) + `oran-wordmark.webp` (533x189, zero green halo, visually verified); `npm run build` -> 1.62s; `npm test` -> 17/17 passed; `npx astro check` -> 0 errors, 0 warnings.

- [x] **T7 — New Real Photos (`FOTOS NUEVAS`), Premium Tabbed App Navigation, Modern Typography & Chameleon Thematic Directory**
  - **Route**: `delegated` (multi-file asset pipeline, typography, tabbed layout navigation, hero clarity, and chameleon thematic directory overhaul; Writer trigger).
  - **Scope**:
    1. Add `FOTOS NUEVAS/` to `.gitignore` and optimize all 13 new real photos in `scripts/optimize-assets.mjs` into `public/images/oran/` (`hero-fondo-oran.webp`, `iglesia-catedral.webp`, `plaza-pizarro.webp`, `monumento-fundador.webp`, `antiguo-cabildo.webp`, `casa-cultura.webp`, `corsos-color-nuevo.webp`, `festi-mango.webp`, `fiesta-patronal.webp`, `folclorisimo.webp`, `gastro-j-lomitos.webp`, `gastro-mira-como-te-como.webp`, `gastro-pena-grande.webp`).
    2. Replace `Fraunces` old-style serif on cards/headings with modern geometric `Outfit` (weights 500–900) + `Plus Jakarta Sans` across `BaseLayout.astro`, `global.css`, and components.
    3. Update `HeroSection.astro` to showcase `hero-fondo-oran.webp` (`FONDO .png`) brightly and clearly (removing the heavy dark-green veil; using only a light top gradient + sleek frosted bottom/left vignette so the collage shines!).
    4. Convert the endless vertical scroll into a **Premium 5-Tab App Experience** (`Inicio`, `City Tour`, `Aves`, `Explorar`, `Eventos y Galería`) controlled seamlessly by the desktop Header, mobile bottom dock, Hero CTA buttons, and quick-launch portal cards on `Inicio` (with URL hash sync, smooth top-of-view transition, and `ContactFooter` anchored cleanly below).
    5. Wire all 6 real landmark photos into `src/data/cityTour.ts` (`hasLandmarkPhoto: true` for all 6 stops!), all 4 new event photos into `src/data/events.ts`, and all 3 real gastronomy photos into `src/data/directory.ts`.
    6. Rebuild `src/components/DirectorySection.astro` with **Chameleon Thematic Sub-Tabs** inspired by the municipal *Viví la Noche* reference but elevated to luxury polish: switching between **Viví la Noche** (neon violet/fuchsia dark grid + glowing title), **Gastronomía** (warm copper/amber dark gourmet + real dish photos), **Alojamientos** (midnight sapphire + champagne boutique), and **Aventura y Naturaleza** (emerald Yungas glow) dynamically transforms the entire section's theme, glow, typography accent, and card styling!
    7. Update tests (`tests/data-integrity.test.ts`, `tests/build-output.test.ts`), rebuild `dist/`, and verify 100% green.
  - **Applicable Checks**: `npm run optimize:assets`, `npm run build`, `npm test`, `npx astro check`.
  - **Evidence**: Commit `61f1547` on `feat/portal-turismo-oran` (followed by refinements `0669cbd`, `67814fa`, `6c1efee`, `6ded561`). `npm run optimize:assets` -> 34 assets; `npm run build` -> 1.11s; `npm test` -> 19/19 passed; `npx astro check` -> 0 errors, 0 warnings.

- [x] **T10 — City Tour Live Experience Gallery (`FOTITO` 8 Real Excursion Photos + Bento/Swipe Showcase + Lightbox)**
  - **Route**: `delegated` (multi-file asset pipeline, typed data, interactive Bento/Swipe + Lightbox gallery inside `CityTourSection.astro`, and tests; Writer trigger).
  - **Scope**: Add `FOTITO/` to `.gitignore`; optimize all 8 real excursion photos (`FOTITO/Photos-1-001 (14)/IMG_8065.JPG`..`IMG_8072.JPG`) in `scripts/optimize-assets.mjs` into `public/images/oran/ct-*.webp`; add `CityTourPhoto` and `CITY_TOUR_EXPERIENCE_GALLERY` in `src/data/types.ts` and `src/data/cityTour.ts`; integrate the **"Así se vive el City Tour — Postales Reales del Recorrido"** module inside `src/components/CityTourSection.astro` (2 large featured lead cards + 6-card grid on desktop, smooth touch snap-carousel on mobile, and accessible `<dialog>` fullscreen lightbox with swipe/keyboard support); update `tests/data-integrity.test.ts` and `tests/build-output.test.ts`.
  - **Applicable Checks**: `npm run optimize:assets`, `npm run build`, `npm test`, `npx astro check`.
  - **Evidence**: Commit `7b1cb53` on `feat/portal-turismo-oran`. `npm run optimize:assets` -> 42 assets (all 8 `ct-*.webp` 164.1–244.4 KB); `npm run build` -> 1 page built to `dist/`; `npm test` -> 21/21 passed; `npx astro check` -> 0 errors, 0 warnings.

- [x] **T11 — Official Municipal Bridge Hub in `Explorar Orán` (Preserving Hidden Legacy Directory via Feature Flag)**
  - **Route**: `delegated` (multi-file update across `src/data/types.ts`, `src/data/directory.ts`, `src/components/DirectorySection.astro`, `src/components/HeroSection.astro`, `src/pages/index.astro`, and tests; Writer trigger).
  - **Scope**:
    1. Keep all existing `DIRECTORY_ITEMS` (`noche`, `gastronomia`, `alojamientos`, `cultura`, `aventura`) intact inside `src/data/directory.ts` gated cleanly behind an exported boolean flag `ENABLE_LOCAL_COMMERCIAL_CARDS = false` so the Gerencia can re-enable local hotel/gastronomy/nightlife cards anytime in 1 line.
    2. Add `OFFICIAL_MUNICIPAL_PORTALS` in `src/data/directory.ts` with 4 verified HTTP-200 official bridge cards (**Hoteles y Alojamientos** -> `https://oran.gob.ar/hospedaje/`, **Gastronomía y Sabores** -> `https://oran.gob.ar/gastronomia/`, **Viví la Noche** -> `https://oran.gob.ar/turismo/`, **Transporte, Quinchos y Servicios** -> `https://oran.gob.ar/turismo/`), each with rich photography, thematic accent color (champagne-sapphire, gourmet amber, neon violet, emerald), badge `"Padrón Oficial Municipal"`, and clear external-portal CTA.
    3. Upgrade `src/components/DirectorySection.astro` (`#explorar`) so:
       - Top showcase displays the **4 Luxury Official Municipal Bridge Cards** (2x2 cinematic `.card-luxury` grid with thematic color glows — sapphire/champagne for Hoteles, warm copper/amber for Gastronomía with real photo, neon purple/magenta for Viví la Noche, emerald/gold for Transporte & Quinchos — opening the verified official municipal directory in a new tab with clear `"Portal Oficial · oran.gob.ar ↗"` indicator) + a prominent banner link to `https://oran.gob.ar/turismo/`.
       - Below (or via sub-tabs **Guía de Servicios (Muni)** · **Cultura y Patrimonio** · **Aventura y Yungas**!), **Cultura y Patrimonio** (*Casa de la Cultura*, *Museo Regional*) and **Aventura y Naturaleza** (*Kayak*, *Enduro*, *El Cedral*, *Yaguareté*) remain displayed directly inside our portal with their chameleon luxury themes!
       - Update Hero quick-pills (`HeroSection.astro`) and `Inicio` quick-launch card (`index.astro`) so clicking *Viví la Noche*, *Gastronomía*, or *Hospedajes* smoothly lands on the **Guía Oficial Municipal** view inside `Explorar` (highlighting the matching portal card!), while `ENABLE_LOCAL_COMMERCIAL_CARDS` stays preserved in code for future expansion.
    4. Update tests (`tests/data-integrity.test.ts`, `tests/build-output.test.ts`) and rebuild `dist/`.
  - **Applicable Checks**: `npx astro build`, `npm test`, `npx astro check`.
  - **Evidence**: Commit `43364c4` on `feat/portal-turismo-oran`. `npx astro build` -> 1 page built to `dist/`; `npm test` -> 22/22 passed; `npx astro check` -> 0 errors, 0 warnings.

- [x] **T12 — GitHub Pages Automated Workflow, Subpath (`BASE_URL`) Support & Absolute WhatsApp OpenGraph URL**
  - **Route**: `delegated` (multi-file CI workflow, Astro config, `withBase` asset path helper across components, and verification tests; Writer trigger).
  - **Scope**: Configure `astro.config.mjs` to read `ASTRO_SITE` and `ASTRO_BASE` environment variables (defaulting to `'/'` locally/Netlify and `/<repo>` on GitHub Pages); ensure `scripts/optimize-assets.mjs` gracefully skips raw re-extraction on CI when `.gitignore`d raw folders are absent while preserving committed `public/images/oran/**`; implement `src/utils/paths.ts` (`withBase` + absolute `og:image` URL resolution in `BaseLayout.astro` when `Astro.site` is defined) and apply `withBase` to all `/images/oran/...` references across Astro components so subpath deployments on GitHub Pages have zero 404 assets and WhatsApp always receives a full `https://...` thumbnail URL; add `.github/workflows/deploy.yml` for zero-cost automated GitHub Pages deployment on push to `main`; verify both default root build and simulated `ASTRO_BASE=/turismo-oran ASTRO_SITE=https://augustovilte00.github.io` build!
  - **Applicable Checks**: `npm run build` (root), simulated GitHub Pages build (`ASTRO_BASE=/turismo-oran`), `npm test`, `npx astro check`.
  - **Evidence**: Commit `db08e1d` on `feat/portal-turismo-oran`. Simulated `/turismo-oran` build -> 116 prefixed asset paths, 0 raw leaks, full `https://augustovilte00.github.io/turismo-oran/images/oran/og-whatsapp-turismo.jpg` OG tag; root `npm run build` -> OK; `npm test` -> 25/25 passed; `npx astro check` -> 0 errors.

## Progress & Verification Log

- All 4 ODD tasks (T1–T4) completed on branch `feat/portal-turismo-oran` (`9b5cf1a`, `6d4effc`, `6402f6e`, `bb46ff3`).
- Parent spot check verified cleanly prior to delivery. Engram mirror remains marked pending due to temporary MCP server disconnection during this session.
- **Next Step**: User can drag `dist/` directly into Netlify Drop (`https://app.netlify.com/drop`) or run `npm run preview` locally to inspect before publishing.
