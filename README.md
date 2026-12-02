# melanotan-2.com

An affiliate-supported reference to Melanotan 2 research. Readers can follow published studies, interpret batch reports, and compare pricing assumptions. Purchases take place on the supplier's site. The disclosure page explains the commission relationship.

## Run locally

Use Node 22.23.4 or later (CI uses Node 24). Run `npm ci` to install from the lockfile.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Astro development server. |
| `npm run build` | Run the prebuild checks and generate the static site in `dist/`. |
| `npm run preview` | Serve the built site locally. |
| `npm run astro -- --help` | Show the Astro CLI commands. |
| `npm run check:claims` | Check regulatory and currency literals and the consistency of reference keys and PMIDs. |
| `npm run check:links` | Check source files for supplier-domain literals outside the affiliate config. |
| `npm run check:headers` | Compare Vercel and Cloudflare header rules. |
| `npm run check:stale` | Check page review dates for validity and the 180-day freshness limit. |
| `npm run check:prereq` | Build and verify the rendered homepage headline, introduction, comparison, provenance, CTA labels and batch state. |

## Architecture and deployment

Astro 7 prerenders the routes in `src/pages/`. Tailwind v4 uses the Vite plugin and shared tokens in `src/styles/tokens.css`. The HTML contains the primary content. Small browser modules handle interactions. Scientific illustrations live in `src/components/viz/`. Social cards and touch icons render at build time.

Vercel serves production from `dist/`. Its headers and trailing-slash policy are in `vercel.json`. Keep the corresponding static header rules in `public/_headers` synchronized. The build requires no runtime service credentials.

`src/layouts/Base.astro` owns canonical URLs, social metadata and shared JSON-LD. The FAQ derives its schema from its visible answers. Interior pages share breadcrumb data between navigation and JSON-LD. The sitemap endpoint uses indexable page review dates. The robots endpoint publishes the sitemap URL.

## Editing and review

`src/content/` holds the reference registry, PMIDs, regulatory sources, study findings, protocol provenance, FAQ data and batch state. Page templates also contain editorial copy. Follow the scientific and disclosure requirements in [AGENTS.md](AGENTS.md).

The push and pull-request workflow runs the freshness and homepage checks and audits the built homepage with Lighthouse. The command list above covers the repository scripts; editorial review, broader accessibility testing and verifying sources remain separate work.

For homepage photography, place matching JPEG, AVIF and WebP exports in `public/photos/`, supply the JPEG path, intrinsic dimensions and descriptive alt text to PhotoSlot. The slot displays the vial illustration when the photo is absent or fails.
