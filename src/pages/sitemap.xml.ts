import type { APIRoute } from "astro";
import { SITE_URL } from "../config";

export const prerender = true;

// Every indexable page exports its review date; 404 is noindex and stays out.
const reviews = import.meta.glob<string | undefined>("./*.astro", { eager: true, import: "lastReviewed" });

const pages = Object.entries(reviews)
  .filter(([file]) => file !== "./404.astro")
  .map(([file, lastReviewed]) => {
    const slug = file.slice(2, -".astro".length);
    return { loc: slug === "index" ? `${SITE_URL}/` : `${SITE_URL}/${slug}/`, lastReviewed };
  })
  // Homepage first, then alphabetical, so the output is stable between builds.
  .sort((a, b) => (a.loc === `${SITE_URL}/` ? -1 : b.loc === `${SITE_URL}/` ? 1 : a.loc.localeCompare(b.loc)));

const xmlEscape = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// <priority> and <changefreq> are ignored by Google and Bing, so only <loc> and <lastmod> are emitted.
const urls = pages
  .map(({ loc, lastReviewed }) =>
    [
      "  <url>",
      `    <loc>${xmlEscape(loc)}</loc>`,
      ...(lastReviewed ? [`    <lastmod>${lastReviewed}</lastmod>`] : []),
      "  </url>",
    ].join("\n")
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

export const GET: APIRoute = () =>
  new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
