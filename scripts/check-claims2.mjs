import { setTimeout as sleep } from "node:timers/promises";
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
    if (markers.length !== 1 || text(markers[0]) !== symbol ||
        !markers[0].children.some(child => child.attributes?.role === "img" && child.attributes.title?.trim() && child.attributes.title === child.attributes["aria-label"])) {
      errors.push(`${route} ${id}: missing or incorrect accessible status marker`);
    }
  });
  if (found.sort().join() !== expectedFigures(route).toSorted().join()) {
    errors.push(`${route} figure inventory differs: ${found.join(", ")}`);
  }
  return errors;
}

const maxCooldownMs = 60_000;

function cooldown(response, attempt) {
  const value = response.headers.get("retry-after")?.trim() ?? "";
  const delay = /^\d+$/.test(value) ? Number(value) * 1000 : Date.parse(value) - Date.now();
  return Math.max(2000 * 2 ** attempt, delay || 0);
}

export async function checkSource(url, request = fetch, wait = sleep) {
  for (let attempt = 0; attempt < 3; attempt++) {
    let rateLimit;
    try {
      const probe = method => request(url, { method, signal: AbortSignal.timeout(10000) });
      let response = await probe("HEAD");
      const pmid = /^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/([1-9]\d*)\/?$/.exec(url)?.[1];
      if ([403, 405, 501].includes(response.status) || (pmid && response.status === 203)) {
        await response.body?.cancel();
        response = await probe("GET");
      }
      const status = response.status;
      if (pmid && status === 203) {
        const html = await response.text();
        if (!html.includes('const challengeDomain = "pubmed.ncbi.nlm.nih.gov"') ||
            !html.includes("const challengeId =")) return "HTTP 203 without a recognized PubMed browser check";

        const api = new URL("https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi");
        api.search = new URLSearchParams({ db: "pubmed", id: pmid, retmode: "json" }).toString();
        const summary = await request(api.href, { method: "GET", signal: AbortSignal.timeout(10000) });
        if (summary.status !== 200) {
          if (summary.status === 429) rateLimit = summary;
          await summary.body?.cancel();
          throw new Error(`NCBI ESummary HTTP ${summary.status}`);
        }
        const { result } = await summary.json();
        const record = result?.[pmid];
        if (result?.uids?.length !== 1 || result.uids[0] !== pmid ||
            record?.uid !== pmid || record.error || !record.title?.trim()) {
          return `NCBI ESummary did not confirm PMID ${pmid}`;
        }
        console.log(`PubMed page probe blocked (HTTP 203); NCBI ESummary confirmed PMID ${pmid}.`);
        return;
      }
      await response.body?.cancel();
      if (status === 200) return;
      if (status === 429) rateLimit = response;
      if (status !== 429 && status < 500) return `HTTP ${status}`;
      throw new Error(`HTTP ${status}`);
    } catch (error) {
      if (attempt === 2) return error.message;
      const delay = rateLimit ? cooldown(rateLimit, attempt) : 500 * (attempt + 1);
      if (delay > maxCooldownMs) return error.message + " (Retry-After exceeds 60s, retry CI later)";
      if (rateLimit) console.warn(error.message + " for " + url + ", waiting " + delay + " ms");
      await wait(delay);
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
    // Stop the batch on a persistent limit instead of hammering the same service.
    if (failure?.includes("HTTP 429")) {
      errors.push("Source verification incomplete due to rate limiting. Retry CI later.");
      break;
    }
    await sleep(400);
  }
  if (errors.length) {
    for (const error of errors) console.error(process.env.GITHUB_ACTIONS ? `::error::${error}` : error);
    process.exitCode = 1;
  } else console.log(`Checked ${Object.keys(claims).length} claims, ${pages.length} pages and ${sources.size} distinct verified-source URLs.`);
}
