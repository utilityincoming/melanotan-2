import type { APIRoute, GetStaticPaths } from "astro";
import { Resvg } from "@resvg/resvg-js";

import satori from "satori";
import { readFileSync } from "node:fs";
import { palette } from "../../lib/brand";

const font = readFileSync("src/assets/fraunces-og.woff");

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

export const GET: APIRoute = async ({ params }) => {
  const meta = pages[params.slug ?? "default"] ?? pages.default!;
  const line = (text: string, fontSize: number, color: string) => ({
    type: "div", props: { style: { fontSize, color: palette(color) }, children: text },
  });
  const svg = await satori({
    type: "div", props: {
      style: { width: "100%", height: "100%", display: "flex", flexDirection: "column",
        justifyContent: "space-between", padding: 72, backgroundColor: palette("ink") },
      children: [
        line("melanotan-2.com", 28, "bronze"),
        { type: "div", props: { style: { display: "flex", flexDirection: "column", gap: 24 },
          children: [line(meta.title, 64, "sand"), line(meta.subtitle, 30, "sand-muted")] } },
        line("Research Use Only", 24, "bronze"),
      ],
    },
  }, { width: 1200, height: 630, fonts: [{ name: "Fraunces", data: font, weight: 400 }] });
  return new Response(new Uint8Array(new Resvg(svg).render().asPng()), {
    headers: { "Content-Type": "image/png" },
  });
};
