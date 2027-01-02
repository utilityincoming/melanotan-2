import { globSync, readFileSync } from "node:fs";
import { parse, walkSync, TEXT_NODE } from "ultrahtml";

const forbidden = [
  "No figure established",
  "No verified routine schedule",
  "does not establish a gauge",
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
  for (const phrase of forbidden) {
    const count = rendered.split(phrase).length - 1;
    if (count) fail(`"${phrase}" (${count})`);
  }
  walkSync(doc, heading => {
    if (!/^h[1-6]$/.test(heading.name) || !/commonly do/i.test(text(heading))) return;
    walkSync(heading.parent, row => {
      if (row.name !== "tr" || row.parent.name === "thead") return;
      const cells = row.children.filter(cell => cell.name === "td");
      if (!cells.some(cell => /\d/.test(text(cell)))) fail(`Practice row lacks a figure: ${text(row)}`);
    });
  });
}
if (!process.exitCode) console.log("Rendered practice checks passed.");
