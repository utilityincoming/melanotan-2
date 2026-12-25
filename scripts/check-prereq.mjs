import { readFileSync } from "node:fs";

const read = path => readFileSync(path, "utf8");
const home = read("src/pages/index.astro");
const html = read("dist/index.html");
const text = markup => markup.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const links = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)];
const slots = [
  ['href="/testing-and-coa/"', "How to read a batch report"],
  ['href="/protocol/"', "Study methods"],
  ['href="/side-effects/"', "Trial findings"],
  ['href="#vial"', "Back to the briefing"],
  ['href="/cost-per-dose/"', "See the portion arithmetic"],
  ['href="/mt-1-vs-mt-2/"', "Melanotan I (MT-1) comparison"],
];
const labels = slots.map(([href, expected]) => {
  const match = links.filter(([_, attrs]) => attrs.includes(href));
  return match.some(item => text(item[2]).includes(expected)) ? expected : "";
});
const hero = html.match(/<section\b[^>]*\bdata-hero\b[^>]*>[\s\S]*?<\/section>/)?.[0] ?? "";
const checks = {
  headline: text(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "") === "Melanotan 2: what the human studies measured, the gaps, and how to check a vial",
  intro: !home.includes("Explore the research behind"),
  comparison: html.includes('href="/protocol/"') && html.includes("Melanotan II (MT-2) study methods") &&
    html.includes('href="/mt-1-vs-mt-2/"') && html.includes("Melanotan I (MT-1) comparison"),
  provenance: html.includes("Practice evidence") && html.includes("PMID 8637402"),
  actions: labels.every(Boolean) && new Set(labels).size === slots.length,
  supplier: !/aminoclub\.com|utm_content=|rel="sponsored/.test(html),
  batch: !hero.includes("LOT PENDING") && !html.includes("LOT PENDING") && !html.includes("Batch report not yet attached") && !html.includes("Read a batch report") && !/<title>[^<]*Review/.test(html),
};
for (const [name, passed] of Object.entries(checks)) {
  console.log(passed ? "PASS" : "FAIL", name);
  if (!passed) process.exitCode = 1;
}
