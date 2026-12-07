# Visual experiment baseline

The deployed site has no active browser analytics receiver for affiliate_click or Web Vitals. Field LCP, CLS, INP, section CTR and variant exposure are unavailable for the pre-change period. The five-route [paired mobile lab comparison](review/claim-migration-performance.md) records historical Lighthouse LCP and transfer weights under controlled conditions. Lighthouse navigation tests cannot supply visitor INP or traffic rankings.

For field comparison, the remaining input is the approved analytics destination and consent model. Collect the same route/template, viewport category, release and observation period before and after a layout change. Report p75 for each vital with sample counts, and distinguish templates with insufficient observations. The visual experiment has no measured CTR delta yet.

### Optional field measurements

Register melanotan-2.com in Plausible Cloud, configure custom event goals `affiliate_click` and `web_vital`, then set `PUBLIC_PLAUSIBLE_ENABLED=true` for the production build only. The default build has collection disabled. Visitors can opt in using the footer on any page. The first eligible navigation after opting in measures LCP and INP in milliseconds and unitless CLS via web-vitals. Browser support and actual interaction determine which metrics arrive.

For the weekly click report, filter the dashboard to the previous complete week and the affiliate_click goal. Break down by page, then supplier and section_id; export event counts. Divide clicks by opted-in pageviews for clicks per pageview. The control label identifies the current design. For performance comparisons, collect field samples across comparable periods and calculate the 75th percentile per page and metric from sample values weighted by event counts. No field samples were available at implementation.
