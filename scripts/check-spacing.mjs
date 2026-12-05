import { globSync, readFileSync } from "node:fs";
import { parse, TEXT_NODE } from "ultrahtml";

const inline = new Set(["a", "span", "strong", "em", "b", "i", "small", "code", "time", "sup", "sub", "abbr", "mark", "label"]);
function renderedText(node) {
  if (node.type === TEXT_NODE) return node.value;
  if (["script", "style", "template", "head"].includes(node.name)) return "";
  const body = (node.children ?? []).map(renderedText).join("");
  return inline.has(node.name) ? body : ` ${body} `;
}

const files = globSync("dist/**/*.html");
if (!files.includes("dist/index.html")) throw new Error("Build the site before checking spacing.");
for (const file of files) {
  const text = renderedText(parse(readFileSync(file, "utf8")));
  for (const match of text.matchAll(/[a-z0-9]with\s|\d20%|[a-z]20%/gi)) {
    console.error(file, text.slice(match.index - 20, match.index + 24).trim());
    process.exitCode = 1;
  }
}
if (!process.exitCode) console.log(`Spacing passed on ${files.length} built pages.`);
