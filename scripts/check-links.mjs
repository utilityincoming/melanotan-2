// Cross-platform check: "aminoclub.com" must not appear in src.
// Fails with exit 1 if the literal is found in any scanned file.

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const FORBIDDEN = "aminoclub.com";
const EXTENSIONS = new Set([".astro", ".ts", ".tsx", ".mdx"]);
const ROOT = "src";

function* walk(dir) {
  for (const entry of readdirSync(dir)) {
    const full = join(dir, entry);
    if (statSync(full).isDirectory()) {
      yield* walk(full);
    } else if (EXTENSIONS.has(extname(entry))) {
      yield full.replace(/\\/g, "/");
    }
  }
}

const violations = [];

for (const file of walk(ROOT)) {
  const content = readFileSync(file, "utf-8");
  if (content.includes(FORBIDDEN)) {
    violations.push(file);
  }
}

if (violations.length > 0) {
  console.error(`\nERROR: "${FORBIDDEN}" found in:\n`);
  for (const v of violations) {
    console.error(`  ${v}`);
  }
  console.error(`\nSupplier affiliate destinations are not used on this site.\n`);
  process.exit(1);
}

console.log(`PASS: "${FORBIDDEN}" is absent from ${ROOT}`);
