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
