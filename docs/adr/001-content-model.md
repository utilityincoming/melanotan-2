# ADR 001 — Trace scientific claims from source to rendered page

**Proposed for review** against main at `085cc99`. This decision covers the homepage, protocol and side-effects content, their shared components and the public figures index. Its implementation begins after review. The submitted brief ends during the invariant list. The performance proposal below uses the merged repository budgets pending confirmation of the remaining brief.

## Starting point

The lockfile and manifest resolve Astro 7 with static output, strict TypeScript and Tailwind. The README identifies Vercel as production, and the repository checks parity with Cloudflare’s static headers. The migration can run entirely at build time on either host. A framework downgrade or hosting change would add deployment risk without improving source traceability.

The three pages assemble facts from page literals, MDX, references, study-findings, protocols, practice and figures. The same seven adverse-effect rows appear on two routes. The eight figures inherit values from practice.ts. Seven have no verified public source. The eighth links to general injection technique for prescribed medicines. The current status formatter branches on the presence of a URL, which loses the distinction between a secondary document and direct evidence. The existing claims gate checks selected literals and reference consistency. The expectation check accepts a digit **or** a time word. These are useful starting checks but leave both evidence scope and rendered coverage open.

## 1. Content architecture

Validate a claim registry with Astro’s build-time Zod integration. Each record has a stable unique `id`, nonblank `text`, `class`, named `source`, nullable `sourceHref`, a real nonfuture calendar date `checkedOn`, and `status`. Use the five requested classes (trial finding, case report, secondary source, general technique, practice consensus) and three statuses (verified, secondary, unverified). Class describes what supports the statement. Status describes the outcome of checking it. A verified case report still supports only the observation in that case.

Use a discriminated union. Verified and secondary records require an HTTPS citation. Verified records additionally require a reviewed primary or manufacturer document applicable to the precise claim. Unverified records require a specific evidence need and may link to context. A link alone never changes status. Reference keys resolve through the existing bibliography. Additional keyed citations retain all sources behind a synthesis. Preserve exact values, units and public fragment IDs on figure records. Record manufacturer provenance as a source kind rather than inventing a sixth claim class. Where direct product instructions resist the five classes, flag the mapping for editorial review before publishing.

Typed components take registry IDs and render text, adjacent citations and accessible markers from the same record. Every figure carries a marker, including verified values. Every unverified claim carries one automatically. Symbols need meaningful accessible names and a visible legend. Generate /figures/ from the figure subset, retaining the existing anchors, dates and evidence requests. Keep pricing calculations, regulatory data and lot state with their existing owners. Narrative transitions remain ordinary text.

Inventory each fact-bearing paragraph, list item, table cell and diagram label on the three routes, including imported MDX, shared data and FAQ/schema consumers. Use a reviewed mapping from source location and expected old text to claim IDs. Run a deterministic codemod with dry-run, stale-input detection and an explicit unmatched list. Stop on ambiguous matches. Rewrite shared consumers before removing figures.ts and redundant values. Compare built text, fragments, citations, accessibility names, tracking and structured data with the baseline. The migration PR reports mapped records and call sites, unmatched items and actual git diff --stat. A second run must produce zero edits. An estimated line count today would hide exceptional cases.

## 2. Verification comes before migration

Start docs/verification-log.md with one entry per in-scope claim ID, including the eight figures. Record the search date, queries, source title and URL, relevant passage and locator, peptide, formulation, population or storage conditions, reviewed alternatives, decision and rationale. For missing evidence, name the document and the precise detail it needs to state. Update checkedOn only after reviewing that record.

For temperature and discard claims, search the named supplier’s product instructions, stability publications and applicable compendial guidance. Distinguish unopened powder from reconstituted solution and chemical stability from sterile in-use life. For equipment, check manufacturer instructions and named clinical technique guidance separately. MedlinePlus supporting a technique for prescribed medicines cannot verify an MT-2 device specification. For each statement, record whether an exact value and its scope appear in the cited passage.

For schedule figures, trace each named source to its origin. Three independent sources agreeing on the same population, units and usage pattern can support secondary reporting, with all citations and the trial limitation visible. Copied vendor guides count as one origin. On disagreement, report attributed ranges or distinct patterns where comparable and retain uncertainty where populations or endpoints differ. Avoid deriving a personal regimen. No upgrade quota. A live product listing, certificate of purity or generic standard cannot by itself establish a storage window or human-use schedule.

Add check:claims2 alongside existing checks. Validate the registry and built marker coverage locally. In its full CI invocation probe distinct verified URLs with bounded timeouts, retries for transient responses and GET fallback for unsupported HEAD. Report the claim IDs, URL and cause on failure. A successful transport check cannot verify a quotation or identify the correct formulation. Keep external fetches out of static rendering, so a source outage remains diagnosable and does not mutate editorial status.

## 3. Browser invariants

Run tests/invariants.spec.ts against the production build served locally at 320 px and 1440 px. Discover HTML routes from dist, including the 404 document, excluding machine-readable assets. Preserve the fast existing gates. Add Playwright as a development dependency if required. No client test code ships.

- Scope each expectation to its own stage body. Require both a digit and a day, week, minute or hour token (including plurals). Exclude the chip, neighboring stages and digits in peptide names. A missing expected stage must also fail.
- Compare a reviewed inventory of expected figure occurrences per route with rendered values, IDs and markers. Assert one accessible marker per occurrence, including repeated values and the generated index. Scanning only elements already carrying markers would miss omissions.
- Require exactly one primary CTA per HTML page and verify it belongs to the intended price card. Preserve the existing referral destinations and tracking.
- Inspect visible rendered text for concatenation across inline elements, including the requested digit/discount and letter/with patterns and the current digit/per rule. Exercise a deliberately broken fixture for each invariant and name the page, block and offending text in failures.

Keep behavioral assertions small. Full-page text snapshots would make legitimate editorial changes noisy and could bless a missing marker during snapshot refresh.

## 4. Performance floor

Reuse the existing Lighthouse CI collection on the homepage, FAQ, comparison and side-effects routes. Keep three cold mobile runs, the existing performance/accessibility/SEO floors of 95, LCP below 1.5 seconds and the script budget below 50 KB. Retain the homepage median transfer limit of 400,000 bytes enforced by scripts/budget.mjs. Capture the baseline and candidate medians on the same runner and report their differences. Check the protocol route on the candidate as a migration-specific sample. A permanent expansion of the CI matrix depends on review of the missing brief. The registry, evidence log and verification client stay out of browser bundles. A second performance harness would increase measurement variance and maintenance cost.

## Delivery and review

1. Inventory and verify. Review the log and unresolved classifications before changing public copy.
2. Introduce the schema, renderer and codemod. Review the migration diff, rendered parity and generated index together.
3. Add the browser invariants, full claims gate and CI failure fixtures. Keep old gates until equivalent coverage is demonstrated.
4. Compare performance, payload and accessible rendering with the baseline. Record results and resolve regressions before merge.
5. Batch mechanical renames, string swaps and spacing in a separate review. Keep evidence changes in the earlier, traceable commits.

Each phase can be reverted independently in reverse order. This ADR requests approval of the design only. Remaining decisions are the missing invariant/performance requirements and classification of any newly discovered manufacturer-only claims.
