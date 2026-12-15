import { faqItems } from "../../content/faq";
import { SITE_NAME } from "../../config";
import type { APIRoute, GetStaticPaths } from "astro";
import { Resvg } from "@resvg/resvg-js";

import { experimental_AstroContainer as AstroContainer } from "astro/container";
import VialIllustration from "../../components/viz/VialIllustration.astro";
import satori from "satori";
// @ts-expect-error upng-js ships no type declarations.
import UPNG from "upng-js";
import { readFileSync } from "node:fs";
import { catalogImage } from "../../lib/catalog-image";
import { palette } from "../../lib/brand";

const font = readFileSync("src/assets/fraunces-og.woff");

// Render the homepage artwork once and resolve CSS tokens for the standalone PNG.
async function renderVial() {
  const container = await AstroContainer.create();
  const markup = await container.renderToString(VialIllustration, { props: { decorative: true } });
  return markup.replace(/var\(--color-([a-z-]+)\)/g, (_, name) => palette(name))
    .replace("<svg ", '<svg x="710" y="28" width="490" height="570" ');
}

let vial: Promise<string> | undefined;

export const prerender = true;

const pages: Record<string, { title: string; subtitle: string }> = {
  home: {
    title: "Melanotan 2 review",
    subtitle: "Studies, limits, and vial checks",
  },
  default: {
    title: SITE_NAME,
    subtitle: "Research-grade peptide data. No hype.",
  },
  "how-melanotan-2-works": {
    title: "How Melanotan 2 works",
    subtitle: "From receptor signals to skin pigment",
  },
  figures: {
    title: "Sources for Protocol Figures",
    subtitle: "Where each protocol figure comes from and what remains unverified",
  },
  protocol: {
    title: "Melanotan 2 Research Protocols",
    subtitle: "What the early studies tested and how to read concentration units",
  },
  "mt-1-vs-mt-2": {
    title: "Melanotan 1 vs Melanotan 2",
    subtitle: "Receptor profiles, effects, and regulatory status compared",
  },
  "side-effects": {
    title: "Melanotan 2 Side Effects",
    subtitle: "Reported adverse effects and limits of the research",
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
    subtitle: `${faqItems.length} questions about MT-2 research`,
  },
  about: {
    title: `About ${SITE_NAME}`,
    subtitle: "An independent, evidence-based research resource",
  },
  disclosure: {
    title: "Affiliate Disclosure",
    subtitle: "Full transparency about how this site earns revenue",
  },
  privacy: {
    title: "Privacy Policy",
    subtitle: "Hosting logs, cookies, and supplier referral links",
  },
};

export const getStaticPaths: GetStaticPaths = () =>
  Object.keys(pages).map((slug) => ({ params: { slug } }));

export const GET: APIRoute = async ({ params }) => {
  const homepage = params.slug === "home";
  const meta = pages[params.slug ?? "default"] ?? pages.default!;
  const line = (text: string, fontSize: number, color: string) => ({
    type: "div", props: { style: { fontSize, color: palette(color) }, children: text },
  });
  const svg = await satori({
    type: "div", props: {
      style: { width: 1200, height: 630, boxSizing: "border-box", display: "flex", flexDirection: "column",
        justifyContent: "space-between", padding: 72, backgroundColor: palette("ink") },
      children: [
        line(SITE_NAME, 28, "bronze"),
        { type: "div", props: { style: { display: "flex", flexDirection: "column", gap: 24, width: 690 },
          children: [line(meta.title, homepage ? 84 : 64, "sand"), line(meta.subtitle, homepage ? 38 : 30, "sand-muted")] } },
        line("Research Use Only", 24, "bronze"),
      ],
    },
  }, { width: 1200, height: 630, fonts: [{ name: "Fraunces", data: font, weight: 400 }] });
  let artwork: string;
  if (homepage) {
    const photo = readFileSync(`public${catalogImage}-960.jpg`).toString("base64");
    artwork = `<svg x="758" width="442" height="630" viewBox="0 0 442 630">
      <image href="data:image/jpeg;base64,${photo}" width="442" height="630" preserveAspectRatio="xMidYMid slice"/>
    </svg>`;
  } else {
    artwork = await (vial ??= renderVial());
  }
  const illustrated = svg.replace("</svg>", artwork + "</svg>");
  const { pixels, width, height } = new Resvg(illustrated).render();
  // Quantize to a 256-colour palette: about 70% smaller with no visible change on these flat designs.
  const png = UPNG.encode([new Uint8Array(pixels).buffer], width, height, homepage ? 0 : 256);
  return new Response(new Uint8Array(png), {
    headers: { "Content-Type": "image/png" },
  });
};
