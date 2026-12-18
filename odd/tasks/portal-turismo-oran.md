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

- [ ] **T1 — Project Foundation, Asset Optimization Pipeline & Editorial Design System**
  - **Route**: `delegated` (touches 2+ non-trivial configuration, script, style, and layout files; Writer trigger).
  - **Scope**: Initialize git repository with `.gitignore` (excluding `node_modules/`, `dist/`, `.astro/`, and raw heavy `FOTOS/` + `MATERIAL/` directories from git history while keeping them intact on disk) and branch `feat/portal-turismo-oran`; scaffold Astro + Tailwind CSS + TypeScript + Vitest + Sharp; implement `scripts/optimize-assets.mjs` to generate mobile-optimized `.webp` images and brand logos in `public/images/oran/`; create `src/styles/global.css`, `src/layouts/BaseLayout.astro`, responsive navigation (`Header.astro` + mobile bottom dock), and Netlify configuration (`public/_redirects`).
  - **Applicable Checks**: Asset optimization execution (`npm run optimize:assets`), output size check (`< 300 KB` per optimized WebP card/hero image), TypeScript/Astro check.
  - **Evidence**: _Pending_

- [ ] **T2 — Scalable Content Architecture & Typed Data Layer (TDD)**
  - **Route**: `delegated` (multi-file typed data architecture + unit test suite; Writer & Preparation triggers).
  - **Scope**: Follow RED -> GREEN TDD with `tests/data-integrity.test.ts` validating data completeness and local image references; implement `src/data/types.ts`, `src/data/site.ts` (official contact at Hipólito Yrigoyen N. 141, `3878-358491`, `turismo@oran.gob.ar`, social links, 1794 colonial history, 4 pillars), `src/data/cityTour.ts` (all 6 Casco Histórico stops + El Cedral & Paseo de Artesanos products), `src/data/birds.ts` (479/520 eBird metrics, UNESCO Yungas Biosphere context, 7 local AICAS + 10 nearby, 12 bird family stats, 24 featured species across Yungueñas/Endémicas, Chaqueñas/Tucán, and Migratorias with Spanish/Scientific/English names), `src/data/directory.ts` (Gastronomía, Alojamientos, Cultura/Noche), and `src/data/events.ts`.
  - **Applicable Checks**: Observed RED then GREEN on `npm test` (`vitest run`).
  - **Evidence**: _Pending_

- [ ] **T3 — Hero Showcase, Orán Identity & Interactive 6-Stop City Tour**
  - **Route**: `delegated` (multi-component UI implementation; Writer trigger).
  - **Scope**: Implement `src/components/HeroSection.astro` (immersive visual hero, official Gerencia de Turismo lockup, live destination highlights, mobile-first CTAs), `src/components/IdentitySection.astro` (1794 colonial narrative, cultural quote, 4 interactive pillars: Naturaleza, Historia, Cultura, El Lapacho), and `src/components/CityTourSection.astro` (interactive 6-stop Casco Histórico route explorer with landmark photography, 1816 Cabildo milestone, map links, and dedicated Stop 6 El Cedral + Paseo de Artesanos regional flavors showcase).
  - **Applicable Checks**: `npm test` and `npm run build` clean compilation.
  - **Evidence**: _Pending_

- [ ] **T4 — Birdwatching Flagship Module, Scalable Directory, Lightbox Gallery, Contact Hub & Build Verification**
  - **Route**: `delegated` (multi-component UI assembly + build output tests + docs; Writer trigger).
  - **Scope**: Implement `src/components/BirdwatchingSection.astro` (dark emerald Yungas showcase, 479 eBird `#1 Nacional` metrics, altitudinal Yungas-Chaco ecoregion breakdown, 7 AICAS explorer, family diversity chart, eBird CTA, and client-side filterable/searchable trilingual bird guide), `src/components/DirectorySection.astro` & `src/components/EventsSection.astro` (filterable Gastronomía, Alojamientos, Cultura/Noche, and Eventos tabs), `src/components/GallerySection.astro` (curated Orán photo grid with accessible mobile/keyboard lightbox), `src/components/ContactFooter.astro` (Hipólito Yrigoyen N. 141 tourist office hub, WhatsApp/phone/email/socials, dual institutional logos, how-to-get-there info), `src/pages/index.astro` full integration + scroll-reveal choreography, build verification tests (`tests/build-output.test.ts`), and `README.md` documenting content expansion and Netlify `dist/` deployment.
  - **Applicable Checks**: `npm test`, `npm run build`, `tests/build-output.test.ts` verifying generated `dist/index.html` and asset bundle integrity, and parent visual/DOM spot check.
  - **Evidence**: _Pending_

## Progress & Verification Log

- Feature initialized before first source write. Awaiting visual asset catalog handoff to execute T1.
- **Next Step**: Complete visual photo cataloging, then execute T1 (`odd-worker`).
