import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(path, import.meta.url), "utf8");
const cloudflare = await read("../public/_headers");
const vercel = JSON.parse(await read("../vercel.json"));
const expected = cloudflare.trim().split(/\r?\n\s*\r?\n/).map((block) => {
  const [pattern, ...lines] = block.split(/\r?\n/);
  const headers = lines.map((line) => {
    const separator = line.indexOf(":");
    assert.ok(separator > 0, "Expected a header name and value");
    return { key: line.slice(0, separator).trim(), value: line.slice(separator + 1).trim() };
  });
  return { source: pattern.replaceAll("*", "(.*)"), headers };
});
assert.deepEqual(vercel.headers, expected, "Vercel and Cloudflare header rules differ");
