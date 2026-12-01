import type { APIRoute } from "astro";
import { SITE_URL } from "../config";

export const prerender = true;

const pages = [
  { path: "", priority: 1.0, changefreq: "weekly" as const },
  { path: "protocol", priority: 0.9, changefreq: "monthly" as const },
  { path: "mt-1-vs-mt-2", priority: 0.9, changefreq: "monthly" as const },
  { path: "side-effects", priority: 0.9, changefreq: "monthly" as const },
  { path: "cost-per-dose", priority: 0.9, changefreq: "monthly" as const },
  { path: "testing-and-coa", priority: 0.8, changefreq: "monthly" as const },
  { path: "faq", priority: 0.8, changefreq: "monthly" as const },
  { path: "about", priority: 0.5, changefreq: "yearly" as const },
  { path: "disclosure", priority: 0.5, changefreq: "yearly" as const },
  { path: "privacy", priority: 0.5, changefreq: "yearly" as const },
];

function xmlEscape(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

const urlset = pages
  .map(
    (p) => `  <url>
    <loc>${xmlEscape(`${SITE_URL}/${p.path ? p.path + "/" : ""}`)}</loc>
    <changefreq>${p.changefreq}</changefreq>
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
