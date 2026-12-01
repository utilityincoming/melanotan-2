// Cross-platform check: "aminoclub.com" must only appear in src/config.ts
// Fails with exit 1 if the literal is found in any other file.

import { readFileSync, readdirSync, statSync } from "node:fs";
import { join, extname } from "node:path";

const FORBIDDEN = "aminoclub.com";
const ALLOWED = "src/config.ts";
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
  if (file === ALLOWED) continue;
  const content = readFileSync(file, "utf-8");
  if (content.includes(FORBIDDEN)) {
    violations.push(file);
  }
}

if (violations.length > 0) {
  console.error(`\nERROR: "${FORBIDDEN}" found outside ${ALLOWED}:\n`);
  for (const v of violations) {
    console.error(`  ${v}`);
  }
  console.error(`\nAll affiliate URLs must use config.ts -> affiliateUrl().\n`);
  process.exit(1);
}

console.log(`PASS: "${FORBIDDEN}" only in ${ALLOWED}`);
