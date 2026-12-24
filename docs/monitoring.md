# Manual site checks

Pick the check that matches the change or reader report.

- [ ] **A portion figure changed.** Confirm the figures still match `src/config.ts` and that no supplier checkout link or currency figure has returned.
- [ ] **A scientific claim changed.** Open its citation and compare the revised sentence with the original paper or regulatory decision. Check the compound, population and outcome. For a regulatory claim, also check the jurisdiction and indication. If the source only supports a narrower statement, revise the sentence.
- [ ] **Hosting changed or a reader reported a broken page.** Open the exact URL on mobile. For a hosting change, follow the redirects to the canonical HTTPS URL and compare the response headers with [the deployed header rules](../public/_headers). For a reported 404, check the referring link and look up the path and approximate time in Cloudflare if request data is available.
