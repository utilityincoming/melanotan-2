import { globSync, readFileSync } from "node:fs";
import { parse, walkSync, TEXT_NODE } from "ultrahtml";

// Unsourced schedule and shelf-life figures removed from the site. They must not return without a source.
const forbidden = [
  /\b(?:hold|start(?:ing)?(?: at| with)?) 250 mcg\b/i,
  /\bstep to 500 mcg\b/i,
  /\bdaily,? (?:for )?2[–-]4 weeks\b/i,
  /\b2[–-]3\s?(?:×|x|times) (?:per|a) week\b/i,
  /\b30 days after mixing\b/i,
];
function text(node) {
  if (node.type === TEXT_NODE) return node.value;
  if (["script", "style", "template"].includes(node.name)) return "";
  return (node.children ?? []).map(text).join(" ").replace(/\s+/g, " ").trim();
}

const files = globSync("dist/**/*.html").sort();
if (!files.includes("dist/protocol/index.html")) {
  console.error("Missing built protocol page. Run npm run build first.");
  process.exit(1);
}

for (const file of files) {
  const doc = parse(readFileSync(file, "utf8"));
  function fail(reason) {
    console.error(`${file}: ${reason}`);
    process.exitCode = 1;
  }
  const rendered = text(doc);
  for (const pattern of forbidden) {
    const match = rendered.match(pattern);
    if (match) fail(`unsourced figure "${match[0]}"`);
  }
}
if (!process.exitCode) console.log("Rendered practice checks passed.");
