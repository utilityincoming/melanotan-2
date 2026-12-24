# Visual optimization preflight

Checked merged main at e739927 and the deployed homepage on December 7, 2026. This is a measurement prerequisite for the layout experiment.

Supplier affiliate links recorded below were later removed. The current site has no aminoclub.com checkout destinations.

| Check | Result |
|---|---|
| Supplier URL generation | Shared config builds direct links with utm_source=affiliate_marketing, code=MELANOTAN and a placement-specific utm_content. |
| Rendering | **P0.** AffiliateCta exists. StickyCta, KitBlock and DecisionRouter render their own anchors. All four renderer paths use sponsored and noopener. The partner decision on noreferrer remains open. |
| Commission disclosure | The live homepage has seven disclosure groups. The merged browser invariant checks disclosure placement on all routes. |
| Outbound conversion | **P0.** In Chromium, activating the live hero link opened a new tab with the expected supplier URL and all three parameters. Supplier navigation was intercepted to avoid generating a referral. No analytics request was observed. No affiliate_click implementation exists in src. |
| Analytics and consent | **P0.** The live homepage loaded the site's Base module. No Plausible, gtag or dataLayer global was present. The configured GA ID is empty. No active collector or consent adapter was identified. Server-side traffic totals would not establish browser click delivery. |

Before comparing layout variants, identify the authorized analytics destination and consent policy, wire the event once across all renderers, and verify receipt in that destination. Baseline section CTR and field INP remain unavailable.
