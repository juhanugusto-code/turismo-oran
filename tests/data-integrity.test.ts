import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

import {
  BRAND_LOGOS,
  CITY_IDENTITY,
  CITY_PILLARS,
  CITY_QUOTE,
  HERO_HIGHLIGHTS,
  HERO_MEDIA,
  HISTORY_MILESTONES,
  OFFICIAL_CONTACT,
} from '@/data/site';
import {
  ARTISAN_PRODUCTS,
  ARTISAN_SHOWCASE_IMAGE,
  CITY_TOUR_EXPERIENCE_GALLERY,
  CITY_TOUR_META,
  CITY_TOUR_STOPS,
} from '@/data/cityTour';
import {
  AICA_SITES,
  BIRDWATCHING_METRICS,
  BIRDWATCHING_SHOWCASE_IMAGE,
  BIRD_FAMILY_STATS,
  ECOREGION_BANDS,
  FEATURED_BIRDS,
} from '@/data/birds';
import {
  DIRECTORY_CATEGORY_LABELS,
  DIRECTORY_ITEMS,
  ENABLE_LOCAL_COMMERCIAL_CARDS,
  OFFICIAL_MUNICIPAL_PORTALS,
} from '@/data/directory';
import { CULTURAL_EVENTS } from '@/data/events';
import { GALLERY_PHOTOS } from '@/data/gallery';
import type { DirectoryCategory } from '@/data/types';

function assertLocalImageExists(imagePath: string): void {
  expect(imagePath).toMatch(/^\/images\/oran\/.+\.(webp|png|jpg)$/);
  const absolutePath = path.join(process.cwd(), 'public', imagePath);
  expect(
    fs.existsSync(absolutePath),
    `Expected image file to exist on disk: ${absolutePath}`
  ).toBe(true);
}

describe('Site metadata and official institutional identity', () => {
  it('provides verified official contact details from the municipal brochure', () => {
    expect(OFFICIAL_CONTACT.organization).toBe(
      'Gerencia de Turismo — Municipalidad de San Ramón de la Nueva Orán'
    );
    expect(OFFICIAL_CONTACT.address).toContain('Hipólito Yrigoyen N. 141');
    expect(OFFICIAL_CONTACT.phoneDisplay).toBe('3878-358491');
    expect(OFFICIAL_CONTACT.phoneHref).toBe('tel:+543878358491');
    expect(OFFICIAL_CONTACT.whatsappHref).toContain('https://wa.me/5493878358491');
    expect(OFFICIAL_CONTACT.email).toBe('turismo@oran.gob.ar');
    expect(OFFICIAL_CONTACT.officialPortal).toBe('https://oran.gob.ar/turismo/');
    expect(OFFICIAL_CONTACT.instagram).toBe('https://www.instagram.com/turismooran/');
    expect(OFFICIAL_CONTACT.tiktok).toBe('https://www.tiktok.com/@turismooran');
    expect(OFFICIAL_CONTACT.facebook).toBe('https://www.facebook.com/gerenciadeturismooran');
    expect(OFFICIAL_CONTACT.mapsUrl).toContain('Hipolito+Yrigoyen+141');
  });

  it('includes the official tagline, 4 hero stats, colonial milestones, and 4 identity pillars', () => {
    expect(CITY_QUOTE).toBe(
      'Orán no solo se visita, se descubre, se disfruta y se recuerda.'
    );

    expect(HERO_HIGHLIGHTS).toHaveLength(4);
    expect(HERO_HIGHLIGHTS.map((item) => item.value)).toEqual(['1794', '#1', '6', '7']);

    expect(CITY_IDENTITY.foundationDate).toContain('31 de agosto de 1794');
    expect(CITY_IDENTITY.founder).toContain('Ramón García de León y Pizarro');
    expect(CITY_IDENTITY.distanceFromSalta).toContain('280 km');
    expect(CITY_IDENTITY.patronSaint).toContain('San Ramón Nonato');

    expect(HISTORY_MILESTONES.length).toBeGreaterThanOrEqual(3);
    const has1794 = HISTORY_MILESTONES.some((m) => m.year === '1794');
    const has1816 = HISTORY_MILESTONES.some(
      (m) => m.year === '1816' && m.dateLabel.includes('15 de agosto')
    );
    expect(has1794).toBe(true);
    expect(has1816).toBe(true);

    expect(CITY_PILLARS).toHaveLength(4);
    expect(CITY_PILLARS.map((p) => p.title)).toEqual([
      'Naturaleza',
      'Historia',
      'Cultura',
      'El Lapacho',
    ]);
  });
});

describe('City Tour — Casco Histórico & Paseo de Artesanos', () => {
  it('defines all 6 numbered stops in sequence and credits Tecnicatura en Turismo', () => {
    expect(CITY_TOUR_META.credit).toContain('Tecnicatura en Turismo');
    expect(CITY_TOUR_STOPS).toHaveLength(6);
    expect(CITY_TOUR_STOPS.map((stop) => stop.order)).toEqual([1, 2, 3, 4, 5, 6]);

    const stopNames = CITY_TOUR_STOPS.map((stop) => stop.name);
    expect(stopNames[0]).toContain('Iglesia Catedral');
    expect(stopNames[1]).toContain('Plaza General Pizarro');
    expect(stopNames[2]).toContain('Monumento al Fundador');
    expect(stopNames[3]).toContain('Antiguo Cabildo');
    expect(stopNames[4]).toContain('Casa de la Cultura');
    expect(stopNames[5]).toContain('El Cedral');

    const uniqueSlugs = new Set(CITY_TOUR_STOPS.map((s) => s.slug));
    expect(uniqueSlugs.size).toBe(6);

    for (const stop of CITY_TOUR_STOPS) {
      expect(stop.description.length).toBeGreaterThan(40);
      expect(stop.highlights.length).toBeGreaterThanOrEqual(2);
      expect(stop.hasLandmarkPhoto, `Expected real landmark photo on stop: ${stop.name}`).toBe(true);
      assertLocalImageExists(stop.image);
    }
  });

  it('includes all 8 regional artisan products and valid showcase image', () => {
    expect(ARTISAN_PRODUCTS).toHaveLength(8);
    const names = ARTISAN_PRODUCTS.map((p) => p.name.toLowerCase());
    expect(names.some((n) => n.includes('miel de caña'))).toBe(true);
    expect(names.some((n) => n.includes('mermeladas'))).toBe(true);
    expect(names.some((n) => n.includes('chancaca'))).toBe(true);
    expect(ARTISAN_SHOWCASE_IMAGE).toBe('/images/oran/artesanias-madera.webp');
  });

  it('curates all 8 live City Tour excursion photos with 2 featured leads and verified ct-*.webp assets', () => {
    expect(CITY_TOUR_EXPERIENCE_GALLERY).toHaveLength(8);

    const featured = CITY_TOUR_EXPERIENCE_GALLERY.filter((item) => item.featured);
    expect(featured).toHaveLength(2);
    expect(featured.map((item) => item.id)).toEqual([
      'ct-avistaje-retrato',
      'ct-rosedal-lapachos',
    ]);

    const expectedIds = [
      'ct-avistaje-retrato',
      'ct-rosedal-lapachos',
      'ct-avistaje-grupo',
      'ct-sendero-vivero',
      'ct-anfitriones-tecnicatura',
      'ct-arado-historico',
      'ct-circuito-canero',
      'ct-bus-citricos',
    ];
    expect(CITY_TOUR_EXPERIENCE_GALLERY.map((item) => item.id)).toEqual(expectedIds);

    for (const photo of CITY_TOUR_EXPERIENCE_GALLERY) {
      expect(photo.title.trim().length).toBeGreaterThan(5);
      expect(photo.tag.trim().length).toBeGreaterThan(3);
      expect(photo.caption.trim().length).toBeGreaterThan(20);
      expect(photo.image).toBe(`/images/oran/${photo.id}.webp`);
      assertLocalImageExists(photo.image);
    }
  });
});

describe('Birdwatching — Orán, Paraíso de las Aves', () => {
  it('exposes verified eBird, UNESCO, and AICAS metrics', () => {
    expect(BIRDWATCHING_METRICS.nationalRank).toBe(1);
    expect(BIRDWATCHING_METRICS.registeredSpecies).toBe(479);
    expect(BIRDWATCHING_METRICS.projectedSpecies).toBe(520);
    expect(BIRDWATCHING_METRICS.localAicasCount).toBe(7);
    expect(BIRDWATCHING_METRICS.nearbyAicasCount).toBe(10);
    expect(BIRDWATCHING_METRICS.unescoYear).toBe(2002);
    expect(BIRDWATCHING_METRICS.ebirdUrl).toBe('https://ebird.org/region/AR-A-OR');
  });

  it('covers Yungas altitudinal bands and Chaco sub-biomes plus all 7 local AICAS', () => {
    expect(ECOREGION_BANDS).toHaveLength(5);
    const yungasCount = ECOREGION_BANDS.filter((b) => b.zone === 'yungas').length;
    const chacoCount = ECOREGION_BANDS.filter((b) => b.zone === 'chaco').length;
    expect(yungasCount).toBe(4);
    expect(chacoCount).toBe(1);

    expect(AICA_SITES).toHaveLength(7);
    const aicaNames = AICA_SITES.map((a) => a.name);
    expect(aicaNames).toEqual([
      'Abra Grande',
      'Chaguaral',
      'Lomas de Olmedo',
      'Parque Provincial Laguna de Pintascayo',
      'Río Santa María',
      'Valle Morado',
      'Sierra de Zenta',
    ]);
  });

  it('lists all 12 bird families sorted in descending order of species count', () => {
    expect(BIRD_FAMILY_STATS).toHaveLength(12);
    expect(BIRD_FAMILY_STATS[0]).toMatchObject({
      familyNameEs: 'Águilas y Aguiluchos',
      speciesCount: 31,
    });
    expect(BIRD_FAMILY_STATS[BIRD_FAMILY_STATS.length - 1]).toMatchObject({
      familyNameEs: 'Atajacaminos',
      speciesCount: 10,
    });

    for (let i = 1; i < BIRD_FAMILY_STATS.length; i += 1) {
      expect(BIRD_FAMILY_STATS[i - 1].speciesCount).toBeGreaterThanOrEqual(
        BIRD_FAMILY_STATS[i].speciesCount
      );
    }
  });

  it('includes all 24 featured species across categories with clean trilingual names', () => {
    expect(FEATURED_BIRDS).toHaveLength(24);

    const yunguenas = FEATURED_BIRDS.filter((b) => b.category === 'yunguenas');
    const chaquenas = FEATURED_BIRDS.filter((b) => b.category === 'chaquenas');
    const migratorias = FEATURED_BIRDS.filter((b) => b.category === 'migratorias');

    expect(yunguenas).toHaveLength(17);
    expect(chaquenas).toHaveLength(4);
    expect(migratorias).toHaveLength(3);

    const ids = new Set(FEATURED_BIRDS.map((b) => b.id));
    expect(ids.size).toBe(24);

    for (const bird of FEATURED_BIRDS) {
      expect(bird.commonNameEs.trim().length).toBeGreaterThan(2);
      expect(bird.commonNameEn.trim().length).toBeGreaterThan(2);
      expect(bird.scientificName.trim().split(/\s+/).length).toBe(2);
      expect(bird.habitatNote.trim().length).toBeGreaterThan(15);
      expect(bird.image).toBe(`/images/oran/birds/${bird.id}.webp`);
      assertLocalImageExists(bird.image);
      // Ensure known PDF brochure typos are fixed
      expect(bird.scientificName).not.toContain('Raaphastos');
      expect(bird.commonNameEn).not.toContain('Hawk-Eaglested-Tinamou');
    }

    const tucan = FEATURED_BIRDS.find((b) => b.commonNameEs === 'Tucán Grande');
    expect(tucan?.scientificName).toBe('Ramphastos toco');

    const aguilaViuda = FEATURED_BIRDS.find((b) => b.commonNameEs === 'Águila Viuda');
    expect(aguilaViuda?.commonNameEn).toBe('Black-and-white Hawk-Eagle');
  });
});

describe('Scalable Directory, Cultural Events & Curated Gallery', () => {
  it('populates all 5 directory categories cleanly, keeping nightlife separate from culture', () => {
    const categories: DirectoryCategory[] = [
      'noche',
      'cultura',
      'gastronomia',
      'alojamientos',
      'aventura',
    ];

    for (const category of categories) {
      expect(DIRECTORY_CATEGORY_LABELS[category]).toBeTruthy();
      const items = DIRECTORY_ITEMS.filter((item) => item.category === category);
      expect(items.length).toBeGreaterThanOrEqual(2);
    }

    const nightItems = DIRECTORY_ITEMS.filter((item) => item.category === 'noche');
    expect(nightItems.map((item) => item.id)).toEqual([
      'blum-oran',
      'la-tropi',
      'voodoo-resto-bar',
    ]);
    expect(nightItems.some((item) => item.id.includes('casa-de-la-cultura'))).toBe(false);
    expect(nightItems.some((item) => item.id.includes('museo'))).toBe(false);

    const cultureItems = DIRECTORY_ITEMS.filter((item) => item.category === 'cultura');
    expect(cultureItems.map((item) => item.id)).toEqual([
      'casa-de-la-cultura-incaa',
      'museo-regional-ex-estacion',
    ]);

    const casaCultura = cultureItems.find((item) => item.id === 'casa-de-la-cultura-incaa');
    expect(casaCultura?.image).toBe('/images/oran/casa-cultura.webp');
    const museoRegional = cultureItems.find((item) => item.id === 'museo-regional-ex-estacion');
    expect(museoRegional?.image).toBe('/images/oran/museo-estacion-oran.webp');

    const ids = new Set(DIRECTORY_ITEMS.map((item) => item.id));
    expect(ids.size).toBe(DIRECTORY_ITEMS.length);
  });

  it('exposes 4 verified oran.gob.ar municipal bridge portals and gates legacy commercial cards via ENABLE_LOCAL_COMMERCIAL_CARDS', () => {
    expect(ENABLE_LOCAL_COMMERCIAL_CARDS).toBe(false);
    expect(OFFICIAL_MUNICIPAL_PORTALS).toHaveLength(4);

    expect(OFFICIAL_MUNICIPAL_PORTALS.map((card) => card.id)).toEqual([
      'portal-hospedajes',
      'portal-gastronomia',
      'portal-noche',
      'portal-servicios',
    ]);

    expect(OFFICIAL_MUNICIPAL_PORTALS.map((card) => card.accentTheme)).toEqual([
      'sapphire',
      'amber',
      'violet',
      'emerald',
    ]);

    const allowedUrls = new Set([
      'https://oran.gob.ar/hospedaje/',
      'https://oran.gob.ar/gastronomia/',
      'https://oran.gob.ar/turismo/',
      'https://oran.gob.ar/transporte/',
      'https://oran.gob.ar/quinchos/',
    ]);

    for (const portal of OFFICIAL_MUNICIPAL_PORTALS) {
      expect(portal.title.trim().length).toBeGreaterThan(5);
      expect(portal.subtitle.trim().length).toBeGreaterThan(5);
      expect(portal.badge.trim().length).toBeGreaterThan(5);
      expect(portal.description.trim().length).toBeGreaterThan(25);
      expect(portal.ctaLabel.trim().length).toBeGreaterThan(10);
      expect(portal.href).toMatch(/^https:\/\/oran\.gob\.ar\/[a-z-]+\/$/);
      expect(allowedUrls.has(portal.href)).toBe(true);
      assertLocalImageExists(portal.image);

      for (const secondary of portal.secondaryLinks ?? []) {
        expect(secondary.label.trim().length).toBeGreaterThan(3);
        expect(secondary.href).toMatch(/^https:\/\/oran\.gob\.ar\/[a-z-]+\/$/);
        expect(allowedUrls.has(secondary.href)).toBe(true);
      }
    }
  });

  it('lists all 5 signature Orán cultural events', () => {
    expect(CULTURAL_EVENTS).toHaveLength(5);
    const names = CULTURAL_EVENTS.map((event) => event.name.toLowerCase());
    expect(names.some((n) => n.includes('corsos'))).toBe(true);
    expect(names.some((n) => n.includes('arete guasu'))).toBe(true);
    expect(names.some((n) => n.includes('festi mango'))).toBe(true);
    expect(names.some((n) => n.includes('folclorísimo'))).toBe(true);
    expect(names.some((n) => n.includes('san ramón nonato'))).toBe(true);
  });

  it('curates 10 to 12 gallery photos with unique IDs and editorial captions', () => {
    expect(GALLERY_PHOTOS.length).toBeGreaterThanOrEqual(10);
    expect(GALLERY_PHOTOS.length).toBeLessThanOrEqual(12);

    const ids = new Set(GALLERY_PHOTOS.map((photo) => photo.id));
    expect(ids.size).toBe(GALLERY_PHOTOS.length);

    for (const photo of GALLERY_PHOTOS) {
      expect(photo.title.trim().length).toBeGreaterThan(3);
      expect(photo.caption.trim().length).toBeGreaterThan(15);
      expect(['landscape', 'portrait', 'wide', 'square']).toContain(photo.aspect);
    }
  });
});

describe('Local WebP asset integrity across all data modules', () => {
  it('wires all 13 new real photos across hero, city tour, events, and gastronomy', () => {
    expect(HERO_MEDIA.primary).toBe('/images/oran/hero-fondo-oran.webp');
    assertLocalImageExists(HERO_MEDIA.primary);

    const expectedCityTourImages = [
      '/images/oran/iglesia-catedral.webp',
      '/images/oran/plaza-pizarro.webp',
      '/images/oran/monumento-fundador.webp',
      '/images/oran/antiguo-cabildo.webp',
      '/images/oran/casa-cultura.webp',
      '/images/oran/el-cedral-arroyo.webp',
    ];
    expect(CITY_TOUR_STOPS.map((s) => s.image)).toEqual(expectedCityTourImages);

    const eventImages = CULTURAL_EVENTS.map((e) => e.image);
    expect(eventImages).toContain('/images/oran/corsos-color-nuevo.webp');
    expect(eventImages).toContain('/images/oran/festi-mango.webp');
    expect(eventImages).toContain('/images/oran/folclorisimo.webp');
    expect(eventImages).toContain('/images/oran/fiesta-patronal.webp');
    expect(eventImages).toContain('/images/oran/arete-guasu.webp');

    const gastroImages = DIRECTORY_ITEMS.filter((i) => i.category === 'gastronomia').map(
      (i) => i.image
    );
    expect(gastroImages).toEqual([
      '/images/oran/gastro-pena-grande.webp',
      '/images/oran/gastro-mira-como-te-como.webp',
      '/images/oran/gastro-j-lomitos.webp',
    ]);
  });

  it('verifies that every referenced /images/oran/ asset exists on disk', () => {
    const referencedImages: string[] = [
      BRAND_LOGOS.gerencia,
      BRAND_LOGOS.municipalidad,
      HERO_MEDIA.primary,
      HERO_MEDIA.secondary,
      ...CITY_PILLARS.map((p) => p.image),
      ...CITY_TOUR_STOPS.map((s) => s.image),
      ...CITY_TOUR_EXPERIENCE_GALLERY.map((p) => p.image),
      ARTISAN_SHOWCASE_IMAGE,
      BIRDWATCHING_SHOWCASE_IMAGE,
      ...FEATURED_BIRDS.map((b) => b.image),
      ...OFFICIAL_MUNICIPAL_PORTALS.map((p) => p.image),
      ...DIRECTORY_ITEMS.flatMap((d) => (d.image ? [d.image] : [])),
      ...CULTURAL_EVENTS.map((e) => e.image),
      ...GALLERY_PHOTOS.map((g) => g.image),
    ];

    expect(referencedImages.length).toBeGreaterThan(20);

    for (const imagePath of referencedImages) {
      assertLocalImageExists(imagePath);
    }
  });
});
