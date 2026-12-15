// Optional regenerator for public/diagrams/*.webp. Requires a local `sharp` install;
// sharp is not a project runtime dependency — commit the WebP outputs instead.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public/diagrams");
mkdirSync(outDir, { recursive: true });

const diagrams = ["mc1r-pathway", "lot-match"];

for (const name of diagrams) {
  const svg = readFileSync(join(outDir, `${name}.svg`));
  const webp = await sharp(svg, { density: 144 }).webp({ quality: 82 }).toBuffer();
  writeFileSync(join(outDir, `${name}.webp`), webp);
  console.log(`${name}.webp ${webp.length} bytes`);
}
