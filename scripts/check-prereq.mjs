import { readFileSync } from "node:fs";

const read = path => readFileSync(path, "utf8");
const home = read("src/pages/index.astro");
const html = read("dist/index.html");
const text = markup => markup.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const links = [...html.matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/g)];
const slots = ["hero", "price-card", "protocol-home", "#vial", "final-cta", "sticky-bottom"];
const labels = slots.map(slot => {
  const match = links.filter(([_, attrs]) => slot === "#vial" ? attrs.includes('href="#vial"') :
    new RegExp("utm_content=" + slot + '(?:&|")').test(attrs));
  return match.length === 1 ? text(match[0][2]).split(/20% off|with code/)[0].trim() : "";
});
const hero = html.match(/<section\b[^>]*\bdata-hero\b[^>]*>[\s\S]*?<\/section>/)?.[0] ?? "";
const checks = {
  headline: text(html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? "") === "Melanotan 2: what can you expect from a 10 mg vial?",
  intro: !home.includes("Explore the research behind"),
  comparison: ["router-mt1", "router-mt2"].every(slot => links.filter(([_, attrs]) => attrs.includes(`utm_content=${slot}"`)).length === 1),
  provenance: html.includes("Practice evidence") && html.includes("PMID 8637402"),
  actions: labels.every(Boolean) && new Set(labels).size === 6,
  batch: /(?:>LOT PENDING<|>LOT [^<]+<\/a>)/.test(hero) && (html.match(/LOT PENDING/g) ?? []).length <= 1,
};
for (const [name, passed] of Object.entries(checks)) {
  console.log(passed ? "PASS" : "FAIL", name);
  if (!passed) process.exitCode = 1;
}
