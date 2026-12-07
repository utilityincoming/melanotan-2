import assert from "node:assert/strict";
import test from "node:test";
import { claims, claimSchema } from "../src/content/claim-registry.ts";
import { checkSource, markerErrors } from "./check-claims2.mjs";

test("reject missing evidence class and verified claim without URL", () => {
  for (const invalid of [{ class: undefined }, { sourceHref: null }]) {
    assert.equal(claimSchema.safeParse({ ...claims.nausea, ...invalid }).success, false);
  }
});
test("reject dead citation and retry unsupported HEAD as GET", async () => {
  assert.equal(await checkSource("https://fixture.invalid", async () => new Response(null, { status: 404 })), "HTTP 404");
  const methods = [];
  assert.equal(await checkSource("https://fixture.invalid", async (_, { method }) => {
    methods.push(method);
    return new Response(null, { status: method === "HEAD" ? 405 : 200 });
  }), undefined);
  assert.deepEqual(methods, ["HEAD", "GET"]);
});
test("reject a missing marker and missing figure wrapper independently", () => {
  const errors = markerErrors('<span data-claim="startDose">250 mcg</span>', "/protocol/");
  assert.ok(errors.some(error => error.includes("startDose: missing")));
  assert.ok(errors.some(error => error.includes("inventory differs")));
});

const article = "https://pubmed.ncbi.nlm.nih.gov/8637402/";
const browserCheck = 'const challengeDomain = "pubmed.ncbi.nlm.nih.gov"; const challengeId = "fixture";';
const exact = { uid: "8637402", title: "Fixture publication" };

for (const [label, result, valid] of [
  ["exact PMID", { uids: ["8637402"], 8637402: exact }, true],
  ["empty result", {}, false],
  ["mismatched UID list", { uids: ["987"], 8637402: exact }, false],
  ["mismatched record UID", { uids: ["8637402"], 8637402: { ...exact, uid: "987" } }, false],
  ["absent record", { uids: ["8637402"] }, false],
  ["error record", { uids: ["8637402"], 8637402: { ...exact, error: "missing" } }, false],
]) {
  test(`PubMed browser check: ${label}`, async () => {
    const calls = [];
    const outcome = await checkSource(article, async (url, { method }) => {
      calls.push([url, method]);
      if (url === article) return new Response(method === "GET" ? browserCheck : null, { status: 203 });
      return Response.json({ result });
    });
    assert.deepEqual(calls, [[article, "HEAD"], [article, "GET"], [
      "https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi?db=pubmed&id=8637402&retmode=json", "GET",
    ]]);
    if (valid) assert.equal(outcome, undefined);
    else assert.match(outcome, /did not confirm PMID 8637402/);
  });
}

for (const [url, status, count] of [[article, 404, 1], [article, 203, 2], ["https://example.org/8637402/", 203, 1]]) {
  test(`no API lookup for ordinary ${status} at ${url}`, async () => {
    let calls = 0;
    const outcome = await checkSource(url, async target => {
      assert.equal(target, url);
      calls++;
      return new Response("ordinary response", { status });
    });
    assert.match(outcome, new RegExp(`HTTP ${status}`));
    assert.equal(calls, count);
  });
}
