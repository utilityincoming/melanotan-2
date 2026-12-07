# Visual experiment baseline

The deployed site has no active browser analytics receiver for affiliate_click or Web Vitals. Field LCP, CLS, INP, section CTR and variant exposure are unavailable for the pre-change period. The five-route [paired mobile lab comparison](review/claim-migration-performance.md) records historical Lighthouse LCP and transfer weights under controlled conditions. Lighthouse navigation tests cannot supply visitor INP or traffic rankings.

For field comparison, the remaining input is the approved analytics destination and consent model. Collect the same route/template, viewport category, release and observation period before and after a layout change. Report p75 for each vital with sample counts, and distinguish templates with insufficient observations. The visual experiment has no measured CTR delta yet.
