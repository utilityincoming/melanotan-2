import { globSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { parse, walkSync, TEXT_NODE } from "ultrahtml";
import { claims, claimSchema, figureIds } from "../src/content/claim-registry.ts";

export const indexFigures = ["startDose", "titration", "loading", "maintenance", "needle", "angle", "storageTemp", "storageLife"];
export function expectedFigures(route) {
  if (route === "/figures/") return indexFigures;
  if (route === "/protocol/") return [...indexFigures, "storageTemp"];
  return [];
}

function text(node) {
  return node.type === TEXT_NODE ? node.value : (node.children ?? []).map(text).join("");
}

export function markerErrors(html, route) {
  const errors = [];
  const found = [];
  walkSync(parse(html), node => {
    const id = node.attributes?.["data-claim"];
    if (id === undefined) return;
    if (!Object.hasOwn(claims, id)) {
      errors.push(`${route} unknown claim ${id}`);
      return;
    }
    const claim = claims[id];
    if (claim.figureLabel) found.push(id);
    if (!claim.figureLabel && claim.status !== "unverified") return;
    const markers = node.children.filter(child => child.name === "sup");
    const symbol = { verified: "✓", secondary: "▹", unverified: "○" }[claim.status];
    if (markers.length !== 1 || !text(markers[0]).startsWith(symbol) ||
        !markers[0].children.some(child => child.attributes?.class === "sr-only" && text(child).trim())) {
      errors.push(`${route} ${id}: missing or incorrect accessible status marker`);
    }
  });
  if (found.sort().join() !== expectedFigures(route).toSorted().join()) {
    errors.push(`${route} figure inventory differs: ${found.join(", ")}`);
  }
  return errors;
}

export async function checkSource(url, request = fetch) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const probe = async method => {
        const response = await request(url, { method, signal: AbortSignal.timeout(10000) });
        await response.body?.cancel();
        return response.status;
      };
      let status = await probe("HEAD");
      if ([403, 405, 501].includes(status)) status = await probe("GET");
      if (status === 200) return;
      if (status !== 429 && status < 500) return `HTTP ${status}`;
      throw new Error(`HTTP ${status}`);
    } catch (error) {
      if (attempt === 2) return error.message;
      await new Promise(resolve => setTimeout(resolve, 500 * (attempt + 1)));
    }
  }
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const errors = [];
  const sources = new Map();
  for (const claim of Object.values(claims)) {
    claimSchema.parse(claim);
    if (claim.status !== "verified") continue;
    const ids = sources.get(claim.sourceHref) ?? [];
    ids.push(claim.id);
    sources.set(claim.sourceHref, ids);
  }
  if (figureIds.toSorted().join() !== indexFigures.toSorted().join()) errors.push("Review figure inventory against registry");
  const pages = globSync("dist/**/*.html");
  for (const required of ["dist/index.html", "dist/protocol/index.html", "dist/figures/index.html", "dist/side-effects/index.html"]) {
    if (!pages.includes(required)) errors.push(`Missing ${required}`);
  }
  for (const file of pages) {
    const route = file.slice(4).replace(/index\.html$/, "");
    errors.push(...markerErrors(readFileSync(file, "utf8"), route));
  }
  // Avoid a burst of requests to the same publication service.
  for (const [url, ids] of sources) {
    const failure = await checkSource(url);
    if (failure) errors.push(`${ids.join(", ")}: ${url} — ${failure}`);
    await new Promise(resolve => setTimeout(resolve, 400));
  }
  if (errors.length) {
    for (const error of errors) console.error(process.env.GITHUB_ACTIONS ? `::error::${error}` : error);
    process.exitCode = 1;
  } else console.log(`Checked ${Object.keys(claims).length} claims, ${pages.length} pages and ${sources.size} distinct verified-source URLs.`);
}
