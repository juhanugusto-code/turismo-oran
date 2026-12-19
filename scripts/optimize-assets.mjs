import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'images', 'oran');

const MAX_PHOTO_BYTES = 245 * 1024;

/**
 * Deterministic asset pipeline specification.
 * Source files in FOTOS/ and root PNGs are strictly READ-ONLY.
 */
const ASSET_SPECS = [
  {
    source: 'logo-gerencia-turismo-oran-transparente.png',
    output: 'logo-gerencia-turismo.webp',
    kind: 'logo',
    trim: true,
    width: 900,
    quality: 94,
    alphaQuality: 100,
  },
  {
    source: 'LOGO MUNICIAPAL.PNG',
    output: 'oran-wordmark.webp',
    kind: 'wordmark',
  },
  {
    source: 'LOGO MUNICIAPAL.PNG',
    output: 'logo-municipalidad.webp',
    kind: 'logo',
    width: 400,
    quality: 92,
    alphaQuality: 100,
  },
  {
    source: 'LOGO MUNICIAPAL.PNG',
    output: 'favicon.png',
    kind: 'favicon',
    width: 64,
    height: 64,
  },
  {
    source: 'placa-final-turismo-oran-16x9.png',
    output: 'og-turismo-oran.jpg',
    kind: 'og',
    width: 1200,
    height: 630,
    quality: 84,
  },
  {
    source: 'FOTOS/487563633_970987885221186_7522779859976681175_n.jpg',
    output: 'hero-yungas-river.webp',
    kind: 'photo',
    width: 1800,
    quality: 82,
  },
  {
    source: 'FOTOS/IMG_7940.JPG',
    output: 'hero-pimpim-culture.webp',
    kind: 'photo',
    width: 1400,
    quality: 82,
  },
  {
    source: 'FOTOS/IMG_7939.JPG',
    output: 'arete-guasu.webp',
    kind: 'photo',
    width: 1200,
    quality: 82,
  },
  {
    source: 'FOTOS/IMG_7444.JPG',
    output: 'yaguarete-yungas.webp',
    kind: 'photo',
    width: 1000,
    quality: 84,
  },
  {
    source: 'FOTOS/IMG_7441.JPG',
    output: 'plaza-catedral-lapachos.webp',
    kind: 'photo',
    width: 1080,
    quality: 84,
  },
  {
    source: 'FOTOS/IMG_7442.JPG',
    output: 'el-cedral-arroyo.webp',
    kind: 'photo',
    width: 1080,
    quality: 84,
  },
  {
    source: 'FOTOS/IMG_7439.JPG',
    output: 'bandurria-aves.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTOS/IMG_7461.JPG',
    output: 'corsos-pareja.webp',
    kind: 'photo',
    width: 1200,
    quality: 82,
    crop: { leftPct: 0, topPct: 0, rightPct: 0.1, bottomPct: 0 },
  },
  {
    source: 'FOTOS/IMG_7462.JPG',
    output: 'cultura-viva-noche.webp',
    kind: 'photo',
    width: 1000,
    quality: 82,
  },
  {
    source: 'FOTOS/IMG_7935.JPG',
    output: 'enduro-polvo-dorado.webp',
    kind: 'photo',
    width: 1200,
    quality: 82,
  },
  {
    source: 'FOTOS/IMG_7936.JPG',
    output: 'enduro-selva.webp',
    kind: 'photo',
    width: 1200,
    quality: 82,
  },
  {
    source: 'FOTOS/IMG_7440.JPG',
    output: 'kayak-rio-oran.webp',
    kind: 'photo',
    width: 1000,
    quality: 82,
  },
  {
    source: 'FOTOS/IMG_7933.JPG',
    output: 'kayak-puente-rio.webp',
    kind: 'photo',
    width: 1200,
    quality: 82,
    crop: { leftPct: 0, topPct: 0.24, rightPct: 0, bottomPct: 0 },
  },
  {
    source: 'FOTOS/IMG_7437.PNG',
    output: 'artesanias-madera.webp',
    kind: 'photo',
    width: 1000,
    quality: 82,
    crop: { leftPct: 0.06, topPct: 0.06, rightPct: 0.06, bottomPct: 0.06 },
  },
  {
    source: 'FOTOS/museo.jpg',
    output: 'museo-estacion-oran.webp',
    kind: 'photo',
    width: 1200,
    quality: 82,
  },
  {
    source: 'FOTOS/481079565_1010677960986317_3118020111698847128_n.jpg',
    output: 'rio-barranca-yungas.webp',
    kind: 'photo',
    width: 1200,
    quality: 82,
    crop: { leftPct: 0.07, topPct: 0.07, rightPct: 0.07, bottomPct: 0.07 },
  },
  // T7: 13 new real photos from FOTOS NUEVAS/ (READ-ONLY sources)
  {
    source: 'FOTOS NUEVAS/FONDO .png',
    output: 'hero-fondo-oran.webp',
    kind: 'photo',
    width: 1920,
    quality: 86,
    maxBytes: 380 * 1024,
  },
  {
    source: 'FOTOS NUEVAS/IGLESIA CATEDRAL.jpg',
    output: 'iglesia-catedral.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTOS NUEVAS/PLAZA PIZARRO.jpg',
    output: 'plaza-pizarro.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTOS NUEVAS/MONUMENTO GARCIA DE LEON.jpg',
    output: 'monumento-fundador.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTOS NUEVAS/ANTIGUO CABILDO.jpg',
    output: 'antiguo-cabildo.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTOS NUEVAS/CASA DE LA CULTURA.jpg',
    output: 'casa-cultura.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTOS NUEVAS/CORSOS COLOR ORAN.jpg',
    output: 'corsos-color-nuevo.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTOS NUEVAS/FESTI_MANGO_ORAN_CANVA.pdf (6).png',
    output: 'festi-mango.webp',
    kind: 'photo',
    width: 1000,
    quality: 84,
  },
  {
    source: 'FOTOS NUEVAS/fiesta patronal san ramon nonato.jpg',
    output: 'fiesta-patronal.webp',
    kind: 'photo',
    width: 1000,
    quality: 84,
  },
  {
    source: 'FOTOS NUEVAS/folcklorisimo.jpg',
    output: 'folclorisimo.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTOS NUEVAS/J LOMITOS.jpg',
    output: 'gastro-j-lomitos.webp',
    kind: 'photo',
    width: 900,
    quality: 84,
  },
  {
    source: 'FOTOS NUEVAS/MIRA COMO TE COMO.jpg',
    output: 'gastro-mira-como-te-como.webp',
    kind: 'photo',
    width: 900,
    quality: 84,
  },
  {
    source: 'FOTOS NUEVAS/peña grande.jpg',
    output: 'gastro-pena-grande.webp',
    kind: 'photo',
    width: 1000,
    quality: 84,
  },
  // T10: 8 real City Tour excursion photos from FOTITO/Photos-1-001 (14)/ (READ-ONLY sources)
  {
    source: 'FOTITO/Photos-1-001 (14)/IMG_8072.JPG',
    output: 'ct-avistaje-retrato.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTITO/Photos-1-001 (14)/IMG_8068.JPG',
    output: 'ct-rosedal-lapachos.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTITO/Photos-1-001 (14)/IMG_8065.JPG',
    output: 'ct-avistaje-grupo.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTITO/Photos-1-001 (14)/IMG_8070.JPG',
    output: 'ct-sendero-vivero.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTITO/Photos-1-001 (14)/IMG_8071.JPG',
    output: 'ct-anfitriones-tecnicatura.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
    crop: { leftPct: 0, topPct: 0, rightPct: 0, bottomPct: 0.08 },
  },
  {
    source: 'FOTITO/Photos-1-001 (14)/IMG_8067.JPG',
    output: 'ct-arado-historico.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTITO/Photos-1-001 (14)/IMG_8066.JPG',
    output: 'ct-circuito-canero.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
  {
    source: 'FOTITO/Photos-1-001 (14)/IMG_8069.JPG',
    output: 'ct-bus-citricos.webp',
    kind: 'photo',
    width: 1200,
    quality: 84,
  },
];

async function fileExists(filePath) {
  try {
    await fs.access(filePath);
    return true;
  } catch {
    return false;
  }
}

async function processAsset(spec) {
  const sourcePath = path.join(ROOT_DIR, spec.source);
  const outputPath = path.join(OUTPUT_DIR, spec.output);

  if (!(await fileExists(sourcePath))) {
    const alreadyExists = await fileExists(outputPath);
    if (alreadyExists) {
      const stat = await fs.stat(outputPath);
      const cachedMeta = await sharp(outputPath)
        .metadata()
        .catch(() => ({ width: 0, height: 0 }));
      return {
        output: spec.output,
        status: 'cached-git',
        width: cachedMeta.width ?? 0,
        height: cachedMeta.height ?? 0,
        sizeKB: stat.size / 1024,
      };
    }

    throw new Error(
      `Missing raw source "${spec.source}" and no git-tracked output found at "public/images/oran/${spec.output}".`
    );
  }

  // Normalize EXIF orientation before inspecting dimensions or extracting crops.
  const orientedBuffer = await sharp(sourcePath).rotate().toBuffer();
  const baseMeta = await sharp(orientedBuffer).metadata();

  let pipeline = sharp(orientedBuffer);

  if (spec.crop && baseMeta.width && baseMeta.height) {
    const left = Math.round(baseMeta.width * (spec.crop.leftPct ?? 0));
    const top = Math.round(baseMeta.height * (spec.crop.topPct ?? 0));
    const right = Math.round(baseMeta.width * (spec.crop.rightPct ?? 0));
    const bottom = Math.round(baseMeta.height * (spec.crop.bottomPct ?? 0));
    const width = Math.max(1, baseMeta.width - left - right);
    const height = Math.max(1, baseMeta.height - top - bottom);
    pipeline = pipeline.extract({ left, top, width, height });
  }

  let outputBuffer;

  if (spec.kind === 'favicon') {
    outputBuffer = await pipeline
      .resize(spec.width, spec.height, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      })
      .png({ compressionLevel: 9, adaptiveFiltering: true })
      .toBuffer();
  } else if (spec.kind === 'og') {
    outputBuffer = await pipeline
      .resize(spec.width, spec.height, {
        fit: 'cover',
        position: 'center',
      })
      .jpeg({ quality: spec.quality, mozjpeg: true })
      .toBuffer();
  } else if (spec.kind === 'wordmark') {
    // Extract ONLY the official "Orán" lettering (white O, r, n + golden-amber á)
    // from LOGO MUNICIAPAL.PNG, excluding the green teardrop and "municipalidad".
    const { data, info } = await pipeline
      .extract({ left: 176, top: 332, width: 552, height: 202 })
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });

    const bgB = data[2]; // Exact background green blue-channel (~71)
    const goldR = 243;
    const goldG = 184;
    const goldB = 79;
    const out = Buffer.alloc(data.length);

    for (let i = 0; i < data.length; i += 4) {
      const r = data[i];
      const b = data[i + 2];

      if (r <= 3) {
        out[i] = 0;
        out[i + 1] = 0;
        out[i + 2] = 0;
        out[i + 3] = 0;
        continue;
      }

      const bRatio = (b - bgB) / r;
      if (bRatio > 0.35) {
        // White letter pixel ("O", "r", "n") with color-unmixed anti-aliased alpha
        const alphaFloat = Math.min(
          1,
          Math.max(0, (r / 255 + Math.max(0, b - bgB) / (255 - bgB)) * 0.5)
        );
        out[i] = 255;
        out[i + 1] = 255;
        out[i + 2] = 255;
        out[i + 3] = Math.round(alphaFloat * 255);
      } else {
        // Golden-amber letter pixel ("á" + accent) with color-unmixed anti-aliased alpha
        const alphaFloat = Math.min(1, Math.max(0, r / goldR));
        out[i] = goldR;
        out[i + 1] = goldG;
        out[i + 2] = goldB;
        out[i + 3] = Math.round(alphaFloat * 255);
      }
    }

    outputBuffer = await sharp(out, {
      raw: { width: info.width, height: info.height, channels: 4 },
    })
      .trim()
      .webp({ lossless: true, effort: 6 })
      .toBuffer();
  } else if (spec.kind === 'logo') {
    if (spec.trim) {
      pipeline = pipeline.trim();
    }
    outputBuffer = await pipeline
      .resize({ width: spec.width, withoutEnlargement: true })
      .webp({
        quality: spec.quality,
        alphaQuality: spec.alphaQuality ?? 100,
        effort: 6,
      })
      .toBuffer();
  } else {
    // Photo: resize and ensure compressed WebP stays cleanly under byte budget.
    const maxBytes = spec.maxBytes ?? MAX_PHOTO_BYTES;
    const resizedBuffer = await pipeline
      .resize({ width: spec.width, withoutEnlargement: true })
      .toBuffer();

    let quality = spec.quality;
    outputBuffer = await sharp(resizedBuffer)
      .webp({ quality, effort: 6, smartSubsample: true })
      .toBuffer();

    while (outputBuffer.length > maxBytes && quality > 64) {
      quality -= 4;
      outputBuffer = await sharp(resizedBuffer)
        .webp({ quality, effort: 6, smartSubsample: true })
        .toBuffer();
    }

    if (outputBuffer.length > maxBytes) {
      const compactWidth = Math.round(spec.width * 0.88);
      outputBuffer = await pipeline
        .resize({ width: compactWidth, withoutEnlargement: true })
        .webp({ quality: 72, effort: 6, smartSubsample: true })
        .toBuffer();
    }
  }

  await fs.writeFile(outputPath, outputBuffer);
  const outMeta = await sharp(outputBuffer).metadata();

  return {
    output: spec.output,
    status: 'optimized',
    width: outMeta.width ?? 0,
    height: outMeta.height ?? 0,
    sizeKB: outputBuffer.length / 1024,
  };
}

async function main() {
  await fs.mkdir(OUTPUT_DIR, { recursive: true });

  const results = [];
  for (const spec of ASSET_SPECS) {
    results.push(await processAsset(spec));
  }

  console.log('\n[optimize-assets] Turismo Oran — public/images/oran/ summary\n');
  console.log(
    `${'Filename'.padEnd(32)} ${'Dimensions'.padEnd(13)} ${'Size (KB)'.padStart(10)}  Status`
  );
  console.log('-'.repeat(74));

  let totalKB = 0;
  let largestPhoto = { output: '', sizeKB: 0 };

  for (const item of results) {
    totalKB += item.sizeKB;
    if (item.output.endsWith('.webp') && item.sizeKB > largestPhoto.sizeKB) {
      largestPhoto = item;
    }
    const dims = item.width && item.height ? `${item.width}x${item.height}` : '-';
    console.log(
      `${item.output.padEnd(32)} ${dims.padEnd(13)} ${item.sizeKB.toFixed(1).padStart(10)}  ${item.status}`
    );
  }

  console.log('-'.repeat(74));
  console.log(
    `Total: ${results.length} assets | ${totalKB.toFixed(1)} KB | Largest WebP: ${largestPhoto.output} (${largestPhoto.sizeKB.toFixed(1)} KB)\n`
  );
}

main().catch((err) => {
  console.error('[optimize-assets] Failed:', err);
  process.exit(1);
});
