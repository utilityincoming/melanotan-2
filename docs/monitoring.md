# Manual site checks

Pick the check that matches the change or reader report.

- [ ] **Supplier link, offer or discount changed.** Open the affected live link in a private window. Check the outgoing referral parameters against `src/config.ts` and the link’s expected `utm_content`. Follow any age gate and redirects. Confirm where you land, whether the advertised product and price are easy to find, and whether the advertised code applies before payment.
- [ ] **A scientific claim changed.** Open its citation and compare the revised sentence with the original paper or regulatory decision. Check the compound, population and outcome. For a regulatory claim, also check the jurisdiction and indication. If the source only supports a narrower statement, revise the sentence.
- [ ] **Hosting changed or a reader reported a broken page.** Open the exact URL on mobile. For a hosting change, follow the redirects to the canonical HTTPS URL and compare the response headers with [the deployed header rules](../public/_headers). For a reported 404, check the referring link and look up the path and approximate time in Cloudflare if request data is available.
