import { readdir, readFile } from "node:fs/promises";

const today = Date.parse(new Date().toISOString().slice(0, 10));
const day = 86_400_000;
const root = new URL("../src/pages/", import.meta.url);
for (const file of await readdir(root, { recursive: true })) {
  if (!file.endsWith(".astro")) continue;
  const source = await readFile(new URL(file, root), "utf8");
  const frontmatter = source.split(/^---\s*$/m)[1] ?? "";
  const date = /^export const lastReviewed = "(\d{4}-\d{2}-\d{2})";$/m.exec(frontmatter)?.[1];
  const timestamp = Date.parse(date);
  if (!Number.isFinite(timestamp) || new Date(timestamp).toISOString().slice(0, 10) !== date ||
      timestamp > today || today - timestamp > 180 * day) {
    console.error(file, "invalid or stale lastReviewed:", date);
    process.exitCode = 1;
  }
}
