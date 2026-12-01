import type { APIRoute, GetStaticPaths } from "astro";
import { Resvg } from "@resvg/resvg-js";

export const prerender = true;

const pages: Record<string, { title: string; subtitle: string }> = {
  default: {
    title: "Melanotan 2 Reference",
    subtitle: "Research-grade peptide data. No hype.",
  },
  protocol: {
    title: "Melanotan 2 Dosing Protocol",
    subtitle: "Reconstitution, loading, and maintenance schedules",
  },
  "mt-1-vs-mt-2": {
    title: "Melanotan 1 vs Melanotan 2",
    subtitle: "Receptor profiles, effects, and regulatory status compared",
  },
  "side-effects": {
    title: "Melanotan 2 Side Effects",
    subtitle: "Every documented effect from published clinical trials",
  },
  "cost-per-dose": {
    title: "Melanotan 2 Cost Per Dose",
    subtitle: "Transparent pricing breakdown and calculator",
  },
  "testing-and-coa": {
    title: "Testing & Certificate of Analysis",
    subtitle: "Why third-party verification matters for research peptides",
  },
  faq: {
    title: "Melanotan 2 FAQ",
    subtitle: "11 questions answered from published clinical data",
  },
  about: {
    title: "About Melanotan-2 Reference",
    subtitle: "An independent, evidence-based research resource",
  },
  disclosure: {
    title: "Affiliate Disclosure",
    subtitle: "Full transparency about how this site earns revenue",
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "This site collects nothing. Here's exactly what that means.",
  },
};

export const getStaticPaths: GetStaticPaths = () =>
  Object.keys(pages).map((slug) => ({ params: { slug } }));

function escapeXml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export const GET: APIRoute = async ({ params }) => {
  const slug = params.slug ?? "default";
  const meta = pages[slug] ?? pages["default"]!;

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0a0908"/>
  <text x="80" y="120" font-family="Georgia, serif" font-size="14" fill="#d08a3e" font-weight="700" letter-spacing="3" text-transform="uppercase">melanotan-2.com</text>
  <text x="80" y="240" font-family="Georgia, serif" font-size="52" fill="#ede4d6" font-weight="700" letter-spacing="-1">${escapeXml(meta.title)}</text>
  <text x="80" y="310" font-family="Georgia, serif" font-size="26" fill="#b8a99a">${escapeXml(meta.subtitle)}</text>
  <rect x="80" y="550" width="100" height="3" fill="#d08a3e" rx="2"/>
  <text x="1120" y="550" font-family="Georgia, serif" font-size="16" fill="#b8a99a" text-anchor="end">Research Use Only</text>
</svg>`;

  const resvg = new Resvg(svg, {
    fitTo: { mode: "width", value: 1200 },
  });
  const pngData = resvg.render();
  const pngBuffer = pngData.asPng();

  return new Response(pngBuffer, {
    headers: { "Content-Type": "image/png" },
  });
};
