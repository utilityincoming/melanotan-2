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
  let sections = 0;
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
    if (node.value.trim() === "What is documented about routine use") {
      sections++;
      const body = visibleText(node.parent.parent);
      if (/\d+\s?(?:mcg|mg)\b|\b(?:daily|per week)\b/i.test(body)) fail("Dosing figure in the routine-use section");
    }
  });
  if (route === "index" && !chips) fail("Missing expectation sections");
  if (!sections) fail("Missing routine-use section");
}
if (!process.exitCode) console.log("Homepage expectations and routine-use sections passed.");
