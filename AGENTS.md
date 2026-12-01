## Development

This is an Astro 7 static site. Run the dev server:

```
npm run dev
```

## Key constraints for agents

1. **Affiliate URLs:** Use `affiliateUrl(source)` from `src/config.ts`. Never type `aminoclub.com` in any component or page. `npm run check:links` enforces this at build time.

2. **Numbers:** All prices, doses, and costs are exported constants in `src/config.ts`. Compute derived values; never hardcode `$23.96` or `0.60` in copy.

3. **Content:** Every factual claim must cite a reference key from `src/content/references.ts`. If a number or claim isn't in a content file, ask rather than invent.

4. **Voice:** Dry, specific, lab-notebook. Short sentences. Admit downsides early. Never "revolutionary", "game-changer", "clinically proven", or emoji.

5. **RUO:** Every page starts with the disclaimer bar. MT-2 is not FDA approved, not a medicine, not medical advice.

6. **Outbound links:** All Amino Club anchors must have `rel="sponsored noopener"` and `target="_blank"`. The `AffiliateCta.astro` component handles this.

7. **Build:** `npm run build` outputs to `dist/`. Cloudflare Pages deploys from this directory.

## Component catalog

| Component | Props | Notes |
|---|---|---|
| `AffiliateCta.astro` | `source`, `label?`, `variant?`, `size?` | Only button component |
| `CodeCopy.astro` | `code` | Copy-to-clipboard discount code |
| `PriceCard.astro` | — | Reads config, computes prices |
| `Nav.astro` | — | 7-page nav, active state |
| `StickyCta.astro` | `source?`, `label?`, `visible?` | Bottom bar, intersection observer |
| `DisclaimerBar.astro` | — | RUO strip above fold |
| `Footer.astro` | — | Copyright, compliance links |
| `SectionHeading.astro` | `title`, `id?`, `subtitle?` | Headings with gradient rule |
| `TrustBar.astro` | — | 4 trust signals inline |
| `TimelineRail.astro` | `events: TimelineEvent[]` | Horizontal milestone rail |
| `DoseTable.astro` | `rows: DoseRow[]` | Protocol table |
| `ComparisonTable.astro` | `rows: ComparisonRow[]` | MT-1 vs MT-2 |
| `SideEffectTable.astro` | `rows: SideEffectRow[]` | Side effects table |
| `FaqList.astro` | `items: FaqItem[]` | `<details>`-based, no JS |
| `TileGrid.astro` | `tiles: Tile[]` | Card grid |

## Content collections

- `src/content/pages/*.mdx` — Long-form copy indexed by Astro content collections
- `src/content/faq.ts` — Typed FAQ items used on `/` and `/faq`
- `src/content/references.ts` — 5 peer-reviewed citations (Dorr 1996, Levine 1991, Dorr 2004, Wessells 1998, Wessells 2000)
