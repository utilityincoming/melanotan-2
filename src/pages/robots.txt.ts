import type { APIRoute } from "astro";
import { SITE_URL } from "../config";

export const prerender = true;

const txt = `User-agent: *
Allow: /
Sitemap: ${SITE_URL}/sitemap.xml
`;

export const GET: APIRoute = () =>
  new Response(txt, {
    headers: { "Content-Type": "text/plain" },
  });
