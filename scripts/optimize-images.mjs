import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = "public/projects";
const MAX_WIDTH = 1600;

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) =>
      entry.isDirectory() ? walk(path.join(dir, entry.name)) : [path.join(dir, entry.name)]
    )
  );
  return nested.flat();
}

const toKB = (bytes) => `${Math.round(bytes / 1024)} KB`;

let totalBefore = 0;
let totalAfter = 0;

for (const file of await walk(ROOT)) {
  if (!/\.png$/i.test(file)) continue;

  const original = await readFile(file);
  const before = (await stat(file)).size;

  const optimized = await sharp(original)
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .png({ palette: true, quality: 85, compressionLevel: 9 })
    .toBuffer();

  // Hanya timpa jika hasilnya memang lebih kecil
  const after = optimized.length < before ? optimized.length : before;
  if (optimized.length < before) await writeFile(file, optimized);

  totalBefore += before;
  totalAfter += after;
  console.log(`${file}: ${toKB(before)} -> ${toKB(after)}`);
}

console.log(`\nTotal: ${toKB(totalBefore)} -> ${toKB(totalAfter)}`);