// Prepares every picture the page uses, as AVIF and WebP, at a few widths.
// Never enlarges: widths above the source are dropped. The results are kept in
// the repository, and a picture is only prepared again when its source changes.
import { createHash } from 'node:crypto';
import { mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const OUT = 'public/img';
const LEDGER = 'images/prepared.json';
const FOLDERS = {
  dishes: { widths: [480, 800, 1200], avif: 54, webp: 78 },
  tray: { widths: [760, 1600], avif: 60, webp: 82 },
  scene: { widths: [780, 1200, 1920, 2560], avif: 52, webp: 78 },
  // Which parts of the hero the ripples must leave alone.
  masks: null,
};

await mkdir(OUT, { recursive: true });
const before = await readFile(LEDGER, 'utf8').then(JSON.parse, () => ({}));
const present = new Set(await readdir(OUT));
const ledger = {};
const manifest = {};
const wanted = new Set();
let prepared = 0;

for (const [folder, recipe] of Object.entries(FOLDERS)) {
  for (const file of (await readdir(`images/${folder}`)).sort()) {
    const name = file.replace(/\.\w+$/, '');
    const source = await readFile(`images/${folder}/${file}`);
    const mark = createHash('sha256').update(JSON.stringify(recipe)).update(source).digest('hex').slice(0, 16);
    ledger[name] = mark;

    if (!recipe) {
      wanted.add(file);
      if (before[name] !== mark || !present.has(file)) await writeFile(`${OUT}/${file}`, source);
      continue;
    }
    const { width, height } = await sharp(source).metadata();
    const widths = [...new Set(recipe.widths.map((w) => Math.min(w, width)))];
    manifest[name] = { width, height, widths };
    const outputs = widths.flatMap((w) => [`${name}-${w}.avif`, `${name}-${w}.webp`]);
    outputs.forEach((output) => wanted.add(output));
    if (before[name] === mark && outputs.every((output) => present.has(output))) continue;

    prepared++;
    for (const w of widths) {
      const sized = sharp(source).resize(w);
      await sized.clone().avif({ quality: recipe.avif, effort: 5 }).toFile(`${OUT}/${name}-${w}.avif`);
      await sized.clone().webp({ quality: recipe.webp, alphaQuality: 92, effort: 5 }).toFile(`${OUT}/${name}-${w}.webp`);
    }
  }
}

for (const file of present) if (!wanted.has(file)) await rm(`${OUT}/${file}`);
await writeFile(LEDGER, JSON.stringify(ledger, null, 1) + '\n');
await writeFile('lib/images.json', JSON.stringify(manifest, null, 1) + '\n');
console.log(`${Object.keys(manifest).length} pictures, ${prepared} prepared again`);
