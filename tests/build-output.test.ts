import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import { FEATURED_BIRDS } from '@/data/birds';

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

  it('does not leak raw FOTOS/ or MATERIAL/ source paths into dist/index.html', () => {
    const html = fs.readFileSync(indexHtmlPath, 'utf-8');

    expect(html).not.toMatch(/FOTOS\//i);
    expect(html).not.toMatch(/MATERIAL\//i);
  });
});
