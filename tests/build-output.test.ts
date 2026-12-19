import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { FEATURED_BIRDS } from '@/data/birds';
import { CITY_TOUR_EXPERIENCE_GALLERY } from '@/data/cityTour';
import { toAbsoluteUrl, withBase } from '@/utils/paths';

const distDir = path.join(process.cwd(), 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');
const redirectsPath = path.join(distDir, '_redirects');

describe('Static build output verification (dist/)', () => {
  it('generates dist/index.html and dist/_redirects', () => {
    expect(fs.existsSync(indexHtmlPath), 'Expected dist/index.html to exist').toBe(true);
    expect(fs.existsSync(redirectsPath), 'Expected dist/_redirects to exist').toBe(true);
  });

  it('contains all verified Orán institutional, historical, and birdwatching content', () => {
    const html = fs.readFileSync(indexHtmlPath, 'utf-8');

    const requiredContent = [
      'Hipólito Yrigoyen N. 141',
      '3878-358491',
      'turismo@oran.gob.ar',
      '479',
      '1794',
      'Iglesia Catedral',
      'El Cedral',
      'Ramphastos toco',
      'Spizaetus isidori',
      'Laguna de Pintascayo',
    ];

    for (const snippet of requiredContent) {
      expect(html, `Expected built HTML to contain "${snippet}"`).toContain(snippet);
    }
  });

  it('resolves every /images/oran/ reference in dist/index.html to an existing file in dist/', () => {
    const html = fs.readFileSync(indexHtmlPath, 'utf-8');
    const matches = html.match(/\/images\/oran\/[a-zA-Z0-9._/-]+/g) ?? [];
    const uniqueAssets = Array.from(new Set(matches));

    expect(uniqueAssets.length).toBeGreaterThan(30);

    for (const assetUrl of uniqueAssets) {
      const resolvedPath = path.join(distDir, assetUrl.replace(/^\//, ''));
      expect(
        fs.existsSync(resolvedPath),
        `Expected built asset to exist on disk: ${resolvedPath} (from ${assetUrl})`
      ).toBe(true);
    }
  });

  it('ships all 24 bird species WebP photos in dist/images/oran/birds/ with eBird.org attribution', () => {
    const html = fs.readFileSync(indexHtmlPath, 'utf-8');
    const birdsDir = path.join(distDir, 'images', 'oran', 'birds');

    expect(fs.existsSync(birdsDir), `Expected ${birdsDir} to exist`).toBe(true);

    const builtBirdFiles = fs.readdirSync(birdsDir).filter((file) => file.endsWith('.webp'));
    expect(builtBirdFiles).toHaveLength(24);

    for (const bird of FEATURED_BIRDS) {
      const expectedPath = `/images/oran/birds/${bird.id}.webp`;
      expect(html, `Expected dist/index.html to reference ${expectedPath}`).toContain(expectedPath);
      expect(
        fs.existsSync(path.join(birdsDir, `${bird.id}.webp`)),
        `Expected ${bird.id}.webp to exist in dist/images/oran/birds/`
      ).toBe(true);
    }

    expect(html).toContain('eBird.org');
    expect(html).toContain('https://ebird.org/');
  });

  it('renders all 5 app tab panels, Outfit display font, Official Municipal Bridge Hub, Chameleon directory themes, and verified assets', () => {
    const html = fs.readFileSync(indexHtmlPath, 'utf-8');

    for (const tabId of ['inicio', 'city-tour', 'aves', 'explorar', 'eventos']) {
      expect(html, `Expected tab panel "${tabId}" in dist/index.html`).toContain(
        `data-tab-panel="${tabId}"`
      );
    }

    expect(html).toContain('Outfit');
    expect(html).toContain('GUÍA OFICIAL');
    expect(html).toContain('ALOJAMIENTO, SABORES Y NOCHE');
    expect(html).toContain('https://oran.gob.ar/hospedaje/');
    expect(html).toContain('https://oran.gob.ar/gastronomia/');
    expect(html).toContain('https://oran.gob.ar/transporte/');
    expect(html).toContain('https://oran.gob.ar/quinchos/');
    expect(html).toContain('https://oran.gob.ar/turismo/');
    expect(html).toContain('CULTURA Y PATRIMONIO');
    expect(html).toContain('AVENTURA');
    expect(html).toContain('data-dir-filter="servicios-muni"');
    expect(html).toContain('data-dir-filter="cultura"');
    expect(html).toContain('data-dir-filter="aventura"');

    for (const cardId of [
      'portal-hospedajes',
      'portal-gastronomia',
      'portal-noche',
      'portal-servicios',
    ]) {
      expect(html, `Expected municipal bridge card "${cardId}" in dist/index.html`).toContain(
        `data-portal-card="${cardId}"`
      );
    }

    const allBuiltAssetsOnDisk = [
      '/images/oran/hero-fondo-oran.webp',
      '/images/oran/iglesia-catedral.webp',
      '/images/oran/plaza-pizarro.webp',
      '/images/oran/monumento-fundador.webp',
      '/images/oran/antiguo-cabildo.webp',
      '/images/oran/casa-cultura.webp',
      '/images/oran/corsos-color-nuevo.webp',
      '/images/oran/festi-mango.webp',
      '/images/oran/fiesta-patronal.webp',
      '/images/oran/folclorisimo.webp',
      '/images/oran/gastro-j-lomitos.webp',
      '/images/oran/gastro-mira-como-te-como.webp',
      '/images/oran/gastro-pena-grande.webp',
      '/images/oran/cultura-viva-noche.webp',
      '/images/oran/hero-yungas-river.webp',
    ];

    for (const assetUrl of allBuiltAssetsOnDisk) {
      const resolvedPath = path.join(distDir, assetUrl.replace(/^\//, ''));
      expect(
        fs.existsSync(resolvedPath),
        `Expected built asset to exist on disk: ${resolvedPath}`
      ).toBe(true);
    }

    const activeHtmlReferencedAssets = [
      '/images/oran/hero-fondo-oran.webp',
      '/images/oran/iglesia-catedral.webp',
      '/images/oran/plaza-pizarro.webp',
      '/images/oran/monumento-fundador.webp',
      '/images/oran/antiguo-cabildo.webp',
      '/images/oran/casa-cultura.webp',
      '/images/oran/corsos-color-nuevo.webp',
      '/images/oran/festi-mango.webp',
      '/images/oran/fiesta-patronal.webp',
      '/images/oran/folclorisimo.webp',
      '/images/oran/gastro-pena-grande.webp',
      '/images/oran/portal-hoteles-altoverde.webp',
      '/images/oran/portal-noche-voodoo.webp',
      '/images/oran/portal-quinchos-manglar.webp',
      '/images/oran/hero-yungas-river.webp',
    ];

    for (const assetUrl of activeHtmlReferencedAssets) {
      expect(html, `Expected dist/index.html to reference ${assetUrl}`).toContain(assetUrl);
    }
  });

  it('ships all 8 City Tour live excursion ct-*.webp assets in dist/ and renders the showcase + lightbox', () => {
    const html = fs.readFileSync(indexHtmlPath, 'utf-8');

    expect(html).toContain('EXPERIENCIA GUIADA EN PRIMERA PERSONA');
    expect(html).toContain('ASÍ SE VIVE EL');
    expect(html).toContain('8 postales reales · Tocá cualquier foto para ampliar');
    expect(html).toContain('id="city-tour-lightbox"');

    expect(CITY_TOUR_EXPERIENCE_GALLERY).toHaveLength(8);

    for (const photo of CITY_TOUR_EXPERIENCE_GALLERY) {
      expect(photo.image).toMatch(/^\/images\/oran\/ct-[a-z0-9-]+\.webp$/);
      expect(html, `Expected dist/index.html to render ${photo.image}`).toContain(photo.image);
      expect(html, `Expected dist/index.html to render title "${photo.title}"`).toContain(
        photo.title
      );

      const resolvedPath = path.join(distDir, photo.image.replace(/^\//, ''));
      expect(
        fs.existsSync(resolvedPath),
        `Expected built City Tour gallery asset to exist in dist/: ${resolvedPath}`
      ).toBe(true);
    }
  });

  it('does not leak raw FOTOS/, FOTOS NUEVAS/, FOTITO/, or MATERIAL/ source paths into dist/index.html', () => {
    const html = fs.readFileSync(indexHtmlPath, 'utf-8');

    expect(html).not.toMatch(/FOTOS\//i);
    expect(html).not.toMatch(/FOTOS NUEVAS\//i);
    expect(html).not.toMatch(/FOTITO\//i);
    expect(html).not.toMatch(/MATERIAL\//i);
  });

  it('emits OpenGraph and Twitter social preview metadata referencing og-whatsapp-turismo.jpg', () => {
    const html = fs.readFileSync(indexHtmlPath, 'utf-8');
    const ogAssetPath = path.join(distDir, 'images', 'oran', 'og-whatsapp-turismo.jpg');

    expect(fs.existsSync(ogAssetPath), `Expected ${ogAssetPath} to exist`).toBe(true);
    expect(html).toContain('property="og:image"');
    expect(html).toContain('property="og:image:secure_url"');
    expect(html).toContain('name="twitter:image"');
    expect(html).toContain('/images/oran/og-whatsapp-turismo.jpg');
  });
});

describe('Subpath BASE_URL & WhatsApp OpenGraph URL helpers (src/utils/paths.ts)', () => {
  it('joins asset paths cleanly for both root ("/") and GitHub Pages subpath ("/turismo-oran") bases', () => {
    expect(withBase('/images/oran/hero-fondo-oran.webp', '/')).toBe(
      '/images/oran/hero-fondo-oran.webp'
    );
    expect(withBase('images/oran/hero-fondo-oran.webp', '/')).toBe(
      '/images/oran/hero-fondo-oran.webp'
    );
    expect(withBase('/images/oran/hero-fondo-oran.webp', '/turismo-oran')).toBe(
      '/turismo-oran/images/oran/hero-fondo-oran.webp'
    );
    expect(withBase('/images/oran/hero-fondo-oran.webp', '/turismo-oran/')).toBe(
      '/turismo-oran/images/oran/hero-fondo-oran.webp'
    );
    expect(withBase('/turismo-oran/images/oran/hero-fondo-oran.webp', '/turismo-oran')).toBe(
      '/turismo-oran/images/oran/hero-fondo-oran.webp'
    );

    expect(withBase('https://oran.gob.ar/turismo/', '/turismo-oran')).toBe(
      'https://oran.gob.ar/turismo/'
    );
    expect(withBase('http://example.com/a.jpg', '/turismo-oran')).toBe('http://example.com/a.jpg');
    expect(withBase('data:image/png;base64,AAAA', '/turismo-oran')).toBe(
      'data:image/png;base64,AAAA'
    );
    expect(withBase('#city-tour', '/turismo-oran')).toBe('#city-tour');
  });

  it('resolves full https:// WhatsApp OpenGraph URLs on GitHub Pages and falls back cleanly locally', () => {
    const githubPagesOrigin = new URL('https://augustovilte00.github.io');

    expect(
      toAbsoluteUrl('/images/oran/og-whatsapp-turismo.jpg', githubPagesOrigin, '/turismo-oran')
    ).toBe('https://augustovilte00.github.io/turismo-oran/images/oran/og-whatsapp-turismo.jpg');

    expect(
      toAbsoluteUrl('/images/oran/og-whatsapp-turismo.jpg', githubPagesOrigin, '/turismo-oran/')
    ).toBe('https://augustovilte00.github.io/turismo-oran/images/oran/og-whatsapp-turismo.jpg');

    expect(
      toAbsoluteUrl(
        '/images/oran/og-whatsapp-turismo.jpg',
        new URL('https://turismo.oran.gob.ar'),
        '/'
      )
    ).toBe('https://turismo.oran.gob.ar/images/oran/og-whatsapp-turismo.jpg');

    expect(toAbsoluteUrl('/images/oran/og-whatsapp-turismo.jpg', undefined, '/')).toBe(
      '/images/oran/og-whatsapp-turismo.jpg'
    );
    expect(toAbsoluteUrl('/images/oran/og-whatsapp-turismo.jpg', undefined, '/turismo-oran')).toBe(
      '/turismo-oran/images/oran/og-whatsapp-turismo.jpg'
    );
  });
});
