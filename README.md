# Melanotan-2.com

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
| `npm run check:claims2` | After building, validate the registry and rendered markers and probe each distinct verified citation. |
| `npm run check:claim-fixtures` | Exercise schema, marker and citation failure paths locally. |
| `npm run check:invariants` | After building, run Chromium against the static pages at 320 and 1440 px. Install Chromium once with `npx playwright install chromium`. |
| `npm run check:links` | Check source files for supplier-domain literals outside the affiliate config. |
| `npm run check:headers` | Compare Vercel and Cloudflare header rules. |
| `npm run check:stale` | Check page review dates for validity and the 180-day freshness limit. |
| `npm run check:prereq` | Build and verify the rendered homepage headline, introduction, comparison, provenance, CTA labels and batch state. |

## Architecture and deployment

Astro prerenders the routes in `src/pages/`. Tailwind v4 uses the Vite plugin and shared tokens in `src/styles/tokens.css`. The HTML contains the primary content. Small browser modules handle interactions. Scientific illustrations live in `src/components/viz/`. Social cards and touch icons render at build time.

Vercel serves production from `dist/`. Its headers and trailing-slash policy are in `vercel.json`. Keep the corresponding static header rules in `public/_headers` synchronized. The build requires no runtime service credentials.

`src/layouts/Base.astro` owns canonical URLs, social metadata and shared JSON-LD. The FAQ derives its schema from its visible answers. Interior pages share breadcrumb data between navigation and JSON-LD. The sitemap endpoint uses indexable page review dates. The robots endpoint publishes the sitemap URL.

## Editing and review

`src/content/` holds the reference registry, PMIDs, regulatory sources, study findings, protocol provenance, FAQ data and batch state. Page templates also contain editorial copy. Follow the scientific and disclosure requirements in [AGENTS.md](AGENTS.md).

The push and pull-request workflow runs the freshness and homepage checks and audits the built homepage with Lighthouse. The command list above covers the repository scripts; editorial review, broader accessibility testing and verifying sources remain separate work.

The homepage catalog picture uses 480 px and 960 px AVIF, WebP and JPEG exports in `public/photos/`. Keep `mt2-catalog.jpg` as the fallback. The COA lot-match example uses the vector vial illustration.

## Domain launch and recovery checklist

1. Confirm the intended production commit in Vercel. Build with Node 24 and serve the Astro output from `dist/`. Attach both `melanotan-2.com` and `www.melanotan-2.com` to the project. The live site already serves from the apex.
2. Identify the authoritative DNS provider and export the current zone before editing. If GoDaddy hosts DNS, replace conflicting parked A/AAAA records at @ and parked www records with the exact records Vercel shows for this project. Remove conflicting GoDaddy forwarding. Preserve MX, TXT, verification and unrelated subdomain records. Leave working records in place.
3. Wait for Vercel to verify both domains and provision TLS. Select the HTTPS apex as primary and configure www as a permanent redirect in Vercel Domains. Verify a nested path and query survive the redirect. Vercel handles HTTP to HTTPS; the repository config normalizes page trailing slashes.
4. Fetch live HTML for the homepage, FAQ and an article. Confirm 200 responses, rendered questions and answers, one H1, apex canonical and social URLs, and matching FAQ answers and article headlines in JSON-LD. Check a missing URL returns 404 and the preferred URL serves without a redirect loop. Check `/index.html` and `/faq/index.html` redirect permanently to `/` and `/faq/`.
5. Verify `https://melanotan-2.com/robots.txt` advertises `https://melanotan-2.com/sitemap.xml`. In the verified Search Console domain property, submit that sitemap, inspect representative URLs with Test live URL, then request indexing for changed pages. After recrawl, compare Google's selected canonical with the declared canonical.
