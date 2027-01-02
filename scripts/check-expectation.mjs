// Inspect the static output used by readers. Run after npm run build.
import { readFileSync } from "node:fs";
import { parse, walkSync, TEXT_NODE } from "ultrahtml";

const label = "Expectation · practice, not trial data";
const figure = /\b\d|\b(?:days?|weeks?|minutes?|hours?)\b/i;
function visibleText(node) {
  if (node.type === TEXT_NODE) return node.value;
  return (node.children ?? []).map(visibleText).join(" ").replace(/\s+/g, " ").trim();
}
for (const route of ["index", "protocol/index"]) {
  const doc = parse(readFileSync(`dist/${route}.html`, "utf8"));
  let chips = 0;
  let cells = 0;
  function fail(message) {
    console.error(`${route}: ${message}`);
    process.exitCode = 1;
  }
  walkSync(doc, node => {
    if (node.type !== TEXT_NODE) return;
    if (node.value.trim() === label) {
      chips++;
      const section = node.parent.parent;
      if (section.name !== "section") return fail("Expectation label outside a section");
      const body = section.children.filter(child => child !== node.parent && !/^h[1-6]$/.test(child.name));
      if (!figure.test(body.map(visibleText).join(" ").replace(/MT-[12]/gi, ""))) fail("Missing time or figure in expectation text");
    }
    if (/^what researchers commonly do$/i.test(node.value.trim())) {
      walkSync(node.parent.parent, cell => {
        if (cell.name !== "td") return;
        cells++;
        const value = visibleText(cell);
        if (!/\d/.test(value) && value !== "No figure established") fail("Missing practice figure or explicit fallback");
      });
    }
  });
  if (route === "index" && !chips) fail("Missing expectation sections");
  if (route === "protocol/index" && !cells) fail("Missing practice table cells");
}
if (!process.exitCode) console.log("Homepage expectations and protocol practice cells passed.");
