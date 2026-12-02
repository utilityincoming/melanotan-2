# Contributor guidance

## Project boundaries

Preserve the static Astro architecture, existing design tokens, responsive layout and server-rendered content. See [README.md](README.md) for setup, commands and deployment. Update both hosting header configurations when a policy changes.

## Evidence and risk communication

- Check the original paper or regulator's decision. Verify the compound, formulation, population, endpoint, follow-up and denominator before extending a finding. Give readers a nearby citation or source link.
- Register scientific citations in `src/content/references.ts` and the corresponding PubMed IDs in `src/content/claims.ts`. Reuse the keyed records. Keep regulatory status scoped to the specific drug, jurisdiction and indication.
- Distinguish trial findings, case reports and unverified practice. A case report can document an observation; estimating its frequency requires population data. Keep lab pricing arithmetic distinct from personal dosing advice.
- Preserve the research-use disclaimer, adverse-event guidance and evidence limits. Record missing evidence explicitly. Publish batch-specific findings only against a matching lot and report.
- Review the scientific copy manually. The automated claim checks detect selected literals and registry inconsistencies. They cannot establish that a paper supports a sentence.

## Commercial information

Use `src/config.ts` for supplier destinations, tracking and pricing. Preserve existing `utm_content` values. Use the shared money helpers for display. Keep affiliate disclosure visible, including the link to `/disclosure/`. Supplier CTAs open in a new tab with `rel="sponsored noopener"`. Scientific reference links are editorial. Describe estimates and discount conditions accurately.

## Verification

Run `npm run check:prereq` and `npm run check:stale`. Verify changed pages in the built output. Check the heading outline, keyboard navigation, image alternatives, reduced-motion behavior and mobile layout for visual changes. Keep visible data and structured data aligned. The homepage CI thresholds are defined in `.github/homepage-lighthouse.cjs`. Set page review dates when the content has been reviewed.
