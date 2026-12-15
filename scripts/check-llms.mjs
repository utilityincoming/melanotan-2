import { readFileSync } from "node:fs";

// Every indexable page in the sitemap should appear in llms.txt, except legal pages.
const skip = new Set(["/privacy/"]);
const sitemap = readFileSync("dist/sitemap.xml", "utf8");
const llms = readFileSync("dist/llms.txt", "utf8");
const pages = [...sitemap.matchAll(/<loc>https?:\/\/[^/]+(\/[^<]*)<\/loc>/g)].map((m) => m[1]);
const listed = new Set([...llms.matchAll(/\]\(https?:\/\/[^/]+(\/[^)]*)\)/g)].map((m) => m[1]));
const missing = pages.filter((p) => !skip.has(p) && !listed.has(p));
const stale = [...listed].filter((p) => !pages.includes(p));
for (const p of missing) console.error(`llms.txt is missing ${p}`);
for (const p of stale) console.error(`llms.txt lists ${p}, which is not in the sitemap`);
if (missing.length || stale.length) process.exitCode = 1;
else console.log(`llms.txt covers all ${pages.length - skip.size} indexable pages.`);
