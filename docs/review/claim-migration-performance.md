# Phase 4 — mobile performance after the claim migration

Compared the parent of PR #100 (`2abe461`, after the verification log) with merged main after PR #102 (`b789d51`). Each cell is the median of three cold mobile Lighthouse navigations. Deltas are candidate minus baseline.

| Route | Scores before → after¹ | LCP before → after (ms) | Δ ms | Transferred before → after (bytes) | Δ bytes | JS before → after (bytes) |
|---|---|---:|---:|---:|---:|---:|
| `/` | 100/100/100/100 → 100/100/100/100 | 1,112.3 → 1,056.0 | -56.3 | 150,706 → 147,330 | -3,376 | 1,929 → 1,929 |
| `/protocol/` | 100/100/100/100 → 100/100/100/100 | 1,052.4 → 1,051.8 | -0.6 | 73,688 → 69,517 | -4,171 | 1,929 → 1,929 |
| `/side-effects/` | 100/100/100/100 → 100/100/100/100 | 1,052.8 → 1,052.6 | -0.2 | 68,220 → 69,340 | +1,120 | 1,929 → 1,929 |
| `/faq/` | 100/100/100/100 → 100/100/100/100 | 1,051.7 → 1,052.0 | +0.3 | 81,453 → 81,917 | +464 | 1,929 → 1,929 |
| `/mt-1-vs-mt-2/` | 100/100/100/100 → 100/100/100/100 | 1,053.7 → 1,052.6 | -1.1 | 70,067 → 69,992 | -75 | 1,929 → 1,929 |

¹ Performance / accessibility / best practices / SEO. Best practices is informational.

## Measurement conditions

Both production builds used Node 24.22.3 and the same installed Astro dependencies. The dependency added during the migration was Playwright for development. Each build ran on its own loopback port with the same Python static server and no HTTP compression. Lighthouse 13.6.0 launched a fresh headless Chromium 156.0.8078.79 for every navigation with its default mobile profile and simulated throttling. The 30 runs were sequential and paired by route. The baseline ran first in rounds one and three, and the candidate ran first in round two. These measurements characterize the static builds on this runner. Production CDN compression, network latency and field LCP can differ.

Use the four CI routes plus `/protocol/` on each revision. Serve each built `dist/` with `python3 -m http.server PORT --bind 127.0.0.1 --directory dist`. Run `lighthouse URL --quiet --chrome-flags="--headless --no-sandbox --disable-dev-shm-usage" --output=json --output-path=REPORT` three times. Compare per-metric medians from the category scores, `largest-contentful-paint.numericValue`, `total-byte-weight.numericValue`, and the script row of `resource-summary`.

The existing floors are 95 for performance, accessibility and SEO, LCP below 1,500 ms, and script transfer below 50,000 bytes. The homepage transfer ceiling is 400,000 bytes. Protocol was included as a migration sample. CI continues to collect its four configured routes.

## Reading the deltas

- Homepage LCP samples (ms), baseline [1112, 1089, 1128], candidate [1056, 1054, 1086].
- Protocol LCP samples (ms), baseline [1052, 1054, 1052], candidate [1052, 1052, 1054].
- Side effects LCP samples (ms), baseline [1052, 1053, 1053], candidate [1053, 1053, 1051].
- FAQ LCP samples (ms), baseline [1051, 1052, 1053], candidate [1052, 1055, 1052].
- Comparison LCP samples (ms), baseline [1054, 1054, 1052], candidate [1053, 1054, 1052].

The shared client JavaScript file is byte-identical across builds (1,735 bytes on disk). The largest transfer reductions are on the homepage and protocol. Those routes removed the receptor comparison graphic and reconstitution strip respectively during migration. The FAQ and side-effects pages gained some HTML for the revised answers, claim markup and citations. Small timing differences between these lab samples do not establish a change in real-user speed.

All five candidate routes met the existing thresholds on the reported medians. The homepage budget script passed on the three candidate reports. Browser checks on both builds found one main landmark and one H1 per route, with no horizontal overflow at 320 or 1440 px. The emergency-care heading remained visible on the side-effects page and the protocol legend retained its sources link.
