# Visual experiment baseline

The original baseline predates Vercel Web Analytics and Speed Insights. Field LCP, CLS, INP, section CTR and variant exposure are unavailable for the pre-change period. The five-route [paired mobile lab comparison](review/claim-migration-performance.md) records historical Lighthouse LCP and transfer weights under controlled conditions. Lighthouse navigation tests cannot supply visitor INP or traffic rankings.

For field comparison, use Vercel Speed Insights. Collect the same route/template, viewport category, release and observation period before and after a layout change. Report p75 for each vital with sample counts, and distinguish templates with insufficient observations. The visual experiment has no measured CTR delta yet.

### Weekly referral report

Supplier affiliate links and `affiliate_click` events are no longer collected. Use pageviews and Speed Insights for traffic and performance comparisons.

### Optional Plausible measurements

Register melanotan-2.com in Plausible Cloud, configure the custom event goal `web_vital`, then set `PUBLIC_PLAUSIBLE_ENABLED=true` for the production build only. Vercel pageviews and Speed Insights remain enabled. Visitors can opt in using the footer on any page. The first eligible navigation after opting in measures LCP and INP in milliseconds and unitless CLS via web-vitals. Browser support and actual interaction determine which metrics arrive.

For performance comparisons, collect field samples across comparable periods and calculate the 75th percentile per page and metric from sample values weighted by event counts. No field samples were available at implementation.
