#!/usr/bin/env node
/**
 * Pre-renders a dark, navy-tinted copy of every photo for use behind text
 * (hero, page headers, the Jummah band). Baking the tint in avoids CSS blend
 * modes, which are slow to paint, and keeps each backdrop small.
 *
 *   npm run backdrops
 */
import { mkdir, readdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const src = fileURLToPath(new URL("../public/images/photos/", import.meta.url));
const out = fileURLToPath(new URL("../public/images/photos/backdrops/", import.meta.url));
await mkdir(out, { recursive: true });

for (const file of (await readdir(src)).filter((f) => f.endsWith(".jpg"))) {
  const info = await sharp(src + file)
    .resize({ width: 1400, withoutEnlargement: true })
    .grayscale()
    .tint({ r: 38, g: 58, b: 110 }) // navy duotone
    .modulate({ brightness: 0.55 })
    .jpeg({ quality: 58, mozjpeg: true })
    .toFile(out + file);
  console.log(file.padEnd(32), `${info.width}x${info.height}`, Math.round(info.size / 1024) + "KB");
}
