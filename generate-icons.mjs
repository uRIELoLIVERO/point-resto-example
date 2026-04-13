#!/usr/bin/env node
/**
 * generate-icons.mjs
 * Genera los iconos PWA (192×192 y 512×512) a partir del favicon SVG.
 *
 * Uso:
 *   node generate-icons.mjs
 *
 * Requiere: sharp
 *   npm install -D sharp
 */

import sharp from 'sharp';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const svgPath    = join(__dirname, 'public', 'favicon.svg');
const outputDir  = join(__dirname, 'public', 'icons');
const svgBuffer  = readFileSync(svgPath);

const sizes = [16, 32, 192, 512];

await Promise.all(
  sizes.map((size) =>
    sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(join(outputDir, `icon-${size}.png`))
      .then(() => console.log(`✓ icon-${size}.png generado`))
  )
);

console.log('\n✅ Todos los íconos generados en /public/icons/');
