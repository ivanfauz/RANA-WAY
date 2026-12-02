/**
 * One-shot asset optimization script:
 * 1. Generates public/og-image.jpg (1200x630) from the Jam Gadang photo for Open Graph.
 * 2. Converts every photo in src/assets/gambar/** to WebP (max 1600px wide)
 *    next to the original, e.g. "Jam Gadang.jpg" → "Jam Gadang.jpg.webp".
 *
 * Run: node scripts/optimize-images.mjs
 */
import sharp from 'sharp';
import { readdirSync, statSync, existsSync } from 'fs';
import { join, extname, basename } from 'path';

const GAMBAR_DIR = 'src/assets/gambar';
const OG_SOURCE = 'src/assets/gambar/Kota Bukittinggi/Jam Gadang.jpg';
const OG_OUTPUT = 'public/og-image.jpg';
const MAX_WIDTH = 1600;
const WEBP_QUALITY = 78;

const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png']);

async function walk(dir) {
  const entries = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) entries.push(...(await walk(full)));
    else entries.push(full);
  }
  return entries;
}

async function run() {
  // 1. OG image 1200x630 (cover-cropped)
  await sharp(OG_SOURCE)
    .resize(1200, 630, { fit: 'cover', position: 'attention' })
    .jpeg({ quality: 82 })
    .toFile(OG_OUTPUT);
  console.log('OG image →', OG_OUTPUT);

  // 2. WebP variants of all photos (skip files that are already .webp)
  const files = (await walk(GAMBAR_DIR)).filter(f => IMAGE_EXT.has(extname(f).toLowerCase()));
  let totalBefore = 0;
  let totalAfter = 0;
  for (const file of files) {
    const out = `${file}.webp`;
    if (existsSync(out)) continue;
    const meta = statSync(file);
    const before = meta.size;
    await sharp(file)
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY })
      .toFile(out);
    const after = statSync(out).size;
    totalBefore += before;
    totalAfter += after;
    if (after < before * 0.95) {
      console.log(`✓ ${basename(file)} ${(before / 1024).toFixed(0)}KB → ${(after / 1024).toFixed(0)}KB`);
    }
  }
  console.log(`\nDone: ${files.length} images. ${(totalBefore / 1048576).toFixed(1)}MB → ${(totalAfter / 1048576).toFixed(1)}MB (variants)`);
}

run().catch(e => { console.error(e); process.exit(1); });
