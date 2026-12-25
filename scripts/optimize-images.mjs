// Compresses every picture listed in data/images.ts and records its size and
// blur preview. Runs automatically before `npm run build`; run `npm run images`
// after adding or replacing a picture. Originals are never modified.
import { createHash } from 'node:crypto';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const root = process.cwd();
const manifestFile = path.join(root, 'data/image-manifest.json');
const outDir = 'optimized';
const MAX_WIDTH = 1920;

const registry = await readFile(path.join(root, 'data/images.ts'), 'utf8');
const sources = [...new Set([...registry.matchAll(/:\s*'(\/[^']+\.(?:png|jpe?g|webp))'/gi)].map((m) => m[1]))];
const previous = existsSync(manifestFile) ? JSON.parse(await readFile(manifestFile, 'utf8')) : {};
const manifest = {};
let written = 0;

await mkdir(path.join(root, 'public', outDir), { recursive: true });

async function optimize(source) {
  const input = await readFile(path.join(root, 'public', source));
  const hash = createHash('sha1').update(input).digest('hex').slice(0, 8);
  const slug = path.basename(source).replace(/\.\w+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const src = `/${outDir}/${slug}.${hash}.webp`;
  const target = path.join(root, 'public', src);

  if (previous[source]?.src === src && existsSync(target)) {
    manifest[source] = previous[source];
    return;
  }

  const { isOpaque } = await sharp(input).stats();
  const { info } = await sharp(input)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: 86, alphaQuality: 95, effort: 4 })
    .toFile(target)
    .then((result) => ({ info: result }));
  manifest[source] = { src, width: info.width, height: info.height };
  // Transparent product cut-outs would show a coloured box, so only opaque photos get a blur.
  if (isOpaque) {
    const blur = await sharp(input).rotate().resize({ width: 12 }).webp({ quality: 30 }).toBuffer();
    manifest[source].blur = `data:image/webp;base64,${blur.toString('base64')}`;
  }
  written += 1;
}

const queue = [...sources];
await Promise.all(Array.from({ length: 4 }, async () => {
  while (queue.length) await optimize(queue.shift());
}));

const sorted = Object.fromEntries(Object.entries(manifest).sort(([a], [b]) => a.localeCompare(b)));
await writeFile(manifestFile, `${JSON.stringify(sorted, null, 2)}\n`);
console.log(`Images: ${sources.length} listed, ${written} optimized, ${sources.length - written} already up to date.`);
