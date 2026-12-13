# Visual experiment baseline

The original baseline predates Vercel Web Analytics and Speed Insights. Field LCP, CLS, INP, section CTR and variant exposure are unavailable for the pre-change period. The five-route [paired mobile lab comparison](review/claim-migration-performance.md) records historical Lighthouse LCP and transfer weights under controlled conditions. Lighthouse navigation tests cannot supply visitor INP or traffic rankings.

For field comparison, use Vercel Speed Insights. Collect the same route/template, viewport category, release and observation period before and after a layout change. Report p75 for each vital with sample counts, and distinguish templates with insufficient observations. The visual experiment has no measured CTR delta yet.

### Weekly referral report

In Vercel Web Analytics, select Production and the previous complete week. Open Custom Events → `affiliate_click`. Filter by `page` and compare event counts by `section_id`, the existing supplier link’s `utm_content`. For example, compare `hero`, `price-card`, `protocol-home`, `final-cta` and `sticky-bottom` on `/`. All current referrals go to Amino Club.

Divide the click count by pageviews on that route for clicks per pageview. Repeat clicks count separately. This does not measure purchases or section impressions. Privacy signals and blockers can reduce click counts. Vercel charges for collected events under the team's plan.

### Optional Plausible measurements

Register melanotan-2.com in Plausible Cloud, configure custom event goals `affiliate_click` and `web_vital`, then set `PUBLIC_PLAUSIBLE_ENABLED=true` for the production build only. This switches referral measurement from Vercel to opt-in Plausible. Vercel pageviews and Speed Insights remain enabled. Visitors can opt in using the footer on any page. The first eligible navigation after opting in measures LCP and INP in milliseconds and unitless CLS via web-vitals. Browser support and actual interaction determine which metrics arrive.

For the weekly click report, filter the dashboard to the previous complete week and the affiliate_click goal. Break down by page, then supplier and section_id; export event counts. Divide clicks by opted-in pageviews for clicks per pageview. The control label identifies the current design. For performance comparisons, collect field samples across comparable periods and calculate the 75th percentile per page and metric from sample values weighted by event counts. No field samples were available at implementation.
