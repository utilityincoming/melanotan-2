import type { APIRoute } from "astro";
import { SITE_URL, SITE_NAME } from "../config";

export const prerender = true;

// Summaries follow each page's meta description. Update both together.
const pages: [path: string, title: string, summary: string][] = [
  ["/", "Melanotan 2 briefing", "Separates small human trials, case reports, studies of a different peptide, and batch-report limits."],
  ["/how-melanotan-2-works/", "How Melanotan 2 works", "Alpha-MSH, MC1R and melanin production, with evidence from human studies."],
  ["/side-effects/", "Side effects", "What small trials and case reports describe about MT-2, including melanoma, muscle breakdown and kidney damage, with links to the original sources."],
  ["/mt-1-vs-mt-2/", "MT-1 vs MT-2", "Afamelanotide and Melanotan 2 compared by receptor activity, clinical research and regulatory status."],
  ["/protocol/", "Research protocols", "Concentration units, dilution arithmetic and the schedule used in the human pilot, and where that evidence ends."],
  ["/figures/", "Protocol figure sources", "Source status of the figures on the protocol page, including open questions about storage after mixing."],
  ["/testing-and-coa/", "Batch testing and COAs", "Matching a lot number to its report and distinguishing HPLC purity, mass spectrometry and peptide content."],
  ["/cost-per-dose/", "Portion arithmetic", "Concentration and portion arithmetic for a 10 mg research vial. Not dosing advice."],
  ["/faq/", "FAQ", "Short answers on terminology, pigmentation research, testing and the limits of human safety data."],
  ["/about/", "About and sources", "How the site selects and cites studies."],
  ["/disclosure/", "Disclosure", "The site's commercial relationships: no supplier affiliate links and no vendor payments."],
];

const txt = `# ${SITE_NAME}

> A research reference on Melanotan 2 (MT-2). MT-2 has no U.S. marketing authorization. Content is for research use only and is not medical advice. Human evidence is limited to small trials and case reports, which cannot establish how often an adverse event occurs or long-term safety.

When quoting, keep findings attributed to the cited study and keep its stated limits. This site does not currently use supplier affiliate links.

## Pages

${pages.map(([path, title, summary]) => `- [${title}](${new URL(path, SITE_URL).href}): ${summary}`).join("\n")}
`;

export const GET: APIRoute = () =>
  new Response(txt, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
