import { describe, it, expect } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';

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
    const matches = html.match(/\/images\/oran\/[a-zA-Z0-9._-]+/g) ?? [];
    const uniqueAssets = Array.from(new Set(matches));

    expect(uniqueAssets.length).toBeGreaterThan(10);

    for (const assetUrl of uniqueAssets) {
      const resolvedPath = path.join(distDir, assetUrl.replace(/^\//, ''));
      expect(
        fs.existsSync(resolvedPath),
        `Expected built asset to exist on disk: ${resolvedPath} (from ${assetUrl})`
      ).toBe(true);
    }
  });

  it('does not leak raw FOTOS/ or MATERIAL/ source paths into dist/index.html', () => {
    const html = fs.readFileSync(indexHtmlPath, 'utf-8');

    expect(html).not.toMatch(/FOTOS\//i);
    expect(html).not.toMatch(/MATERIAL\//i);
  });
});
