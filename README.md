# melanotan-2.com

Content-led affiliate site for Melanotan 2 research reference. Static Astro build → Cloudflare Pages.

## Stack

- Astro 7, static output, TypeScript strict
- Tailwind v4 via `@tailwindcss/vite`
- MDX content collections for long-form copy
- Cloudflare Pages (`npm run build` → `dist/`)

## Commands

| Command | Action |
|---|---|
| `npm run dev` | Dev server at localhost:4321 |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview production build |
| `npm run check:links` | Verify no raw `aminoclub.com` outside config |

## Architecture

```
src/
  config.ts              # Single source: affiliate URL, pricing, domain
  components/            # 14 Astro components (no React)
  layouts/Base.astro     # Head, meta, OG, JSON-LD, sticky CTA
  content/
    pages/*.mdx          # Long-form copy (MDX collection)
    references.ts        # 5 peer-reviewed citations (Dorr, Levine, Wessells)
    faq.ts               # 11 typed Q&A pairs
  pages/                 # Static routes (11 pages + sitemap + robots + OG)
  styles/tokens.css      # Tailwind v4 tokens + Fraunces font
```

## Hard rules

1. **No `aminoclub.com` literals** outside `src/config.ts`. `npm run check:links` enforces.
2. **All numbers from config.** Prices, doses, costs are computed, never typed in copy.
3. **Every claim cites a reference.** No invented data.
4. **RUO framing everywhere.** Not FDA approved, not medical advice.
5. **Outbound links:** `rel="sponsored noopener"`, `target="_blank"`.

## Deploy

Push to `main`. Cloudflare Pages auto-deploys from `dist/` via `npm run build`.

Set env vars in Cloudflare dashboard: none required (fully static).

### Homepage photography

Place matched JPG, AVIF and WebP exports in `public/photos/` with the same basename.
Set the slot's `src` to the JPG path (for example `/photos/vial.jpg`), set the
intrinsic dimensions and supply the photo description. For the COA crop, replace
the caption's batch placeholder with the lot printed on the report. Omit `src`
to render the inline vial illustration.
