import type { APIRoute } from "astro";
import { SITE_URL } from "../config";

export const prerender = true;

const reviews = import.meta.glob<string>("./*.astro", { eager: true, import: "lastReviewed" });
const core = new Set(["protocol", "cost-per-dose"]);
const legal = new Set(["privacy", "disclosure"]);
const pages = Object.entries(reviews)
  .filter(([file]) => file !== "./404.astro")
  .map(([file, lastReviewed]) => {
    const slug = file.slice(2, -".astro".length);
    const path = slug === "index" ? "" : slug;
    const priority = !path ? "1.0" : core.has(path) ? "0.8" : legal.has(path) ? "0.3" : "0.6";
    return { path, lastReviewed, priority };
  });

function xmlEscape(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const urlset = pages
  .map(
    (p) => `  <url>
    <loc>${xmlEscape(`${SITE_URL}/${p.path ? p.path + "/" : ""}`)}</loc>
    <lastmod>${p.lastReviewed}</lastmod>
    <priority>${p.priority}</priority>
  </url>`
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlset}
</urlset>`;

export const GET: APIRoute = () =>
  new Response(xml, {
    headers: { "Content-Type": "application/xml" },
  });
