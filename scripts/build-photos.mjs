#!/usr/bin/env node
// Makes the web sizes for photos straight from their source files.
//
//   npm run photos -- ~/Downloads/boats.png ~/Downloads/nice.png
//
// The photo id is the file name (boats.png -> boats). Output (public/images/<size>/<id>.webp):
//   mini  240px wide        – album list thumbnails
//   grid  900px wide        – album grid tiles
//   view  2560px long edge  – full-screen viewer
// Originals are not stored in the repo. Then add { id, title } to src/data/photos.ts.

import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'public', 'images');

const SIZES = [
  { dir: 'mini', resize: { width: 240 }, quality: 70 },
  { dir: 'grid', resize: { width: 900 }, quality: 74 },
  { dir: 'view', resize: { width: 2560, height: 2560, fit: 'inside' }, quality: 80 },
];

const sources = process.argv.slice(2);
if (sources.length === 0) {
  console.error('usage: npm run photos -- <image> [image...]');
  process.exit(1);
}

for (const s of SIZES) await fs.mkdir(path.join(ROOT, s.dir), { recursive: true });

for (const src of sources) {
  const id = path.basename(src, path.extname(src)).toLowerCase();
  for (const s of SIZES) {
    const out = path.join(ROOT, s.dir, `${id}.webp`);
    await sharp(src)
      .rotate() // respect camera orientation
      .resize({ ...s.resize, withoutEnlargement: true })
      .webp({ quality: s.quality, effort: 5 })
      .toFile(out);
    const kb = Math.round((await fs.stat(out)).size / 1024);
    console.log(`${s.dir}/${id}.webp  ${kb} KB`);
  }
}
