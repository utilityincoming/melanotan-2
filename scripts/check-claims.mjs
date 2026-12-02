import { readdirSync, readFileSync } from "node:fs";
import { posix } from "node:path";

import { PMIDS } from "../src/content/claims.ts";
import { references } from "../src/content/references.ts";

const violations = [];
const seen = new Set();
for (const key of new Set([...Object.keys(references), ...Object.keys(PMIDS)])) {
  const ref = references[key];
  const pmid = PMIDS[key];
  if (ref?.key !== key || !ref.citation?.trim() || !/^[1-9]\d*$/.test(pmid) || seen.has(pmid)) {
    violations.push(`Invalid citation key or PMID: ${key}`);
  }
  seen.add(pmid);
}
function scan(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const file = posix.join(dir, entry.name);
    if (entry.isDirectory()) {
      scan(file);
      continue;
    }
    if (!/\.(astro|mdx?|[cm]?[jt]sx?)$/.test(file) ||
        ["src/content/claims.ts", "src/lib/format.ts"].includes(file)) continue;
    const lines = readFileSync(file, "utf8").split("\n");
    for (const [index, line] of lines.entries()) {
      const terms = line.match(/\b(?:FDA|Scenesse|approved)\b|(?:\$|&#36;|&dollar;)\s*(?:\d[\d,.]*|\$\{)|["']\$["']\s*\+/gi);
      if (file.endsWith(".astro") && !line.includes("`") && /\$\{/.test(line)) {
        violations.push(`${file}:${index + 1}  inline currency expression`);
      }
      if (terms) violations.push(`${file}:${index + 1}  ${terms.join(", ")}`);
    }
  }
}
scan("src");
if (violations.length) {
  console.error(violations.join("\n"));
  process.exitCode = 1;
} else {
  console.log("PASS: claim literals and citation registry checked");
}
