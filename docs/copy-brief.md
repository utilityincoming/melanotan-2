# Copy Brief: melanotan-2.com

## Voice

Dry, specific, lab-notebook. Short sentences. Admit downsides early. Never use:
- "revolutionary"
- "game-changer"
- "clinically proven"
- emoji
- exclamation marks
- marketing superlatives

Prefatory framing on every page: "Research Use Only. Melanotan 2 is not FDA approved,
not a medicine, and not medical advice."

## Guidelines

1. Every factual claim cites a published reference (Dorr 1996, Levine 1991, Dorr 2004,
   Wessells 1998, Wessells 2000).
2. All numbers (price, discount, dose, cost-per-dose) come from `src/config.ts` — never
   hardcoded in copy.
3. Every page has a sticky CTA and 3+ contextual inline links to the homepage.
4. Subpages: 700–1,100 words. Home page: comprehensive, section-driven scroll.
5. Admit limitations before the reader asks. Side effects page lists everything.
   Limitations section is not buried.

## Page Copy

### / (Home)

Hero: Price-above-fold argument. Melanotan 2 10mg at net price with discount code.
One-sentence value prop: synthetic α-MSH analogue studied in five peer-reviewed human
trials. Broad melanocortin receptor agonism. Research use only.

Sections (in order): RUO bar → nav → hero → price card → trust bar → mechanism →
why 10mg → timeline → protocol → side effects → comparison → supplier quality →
limitations → FAQ → final CTA → footer.

### /protocol

Own the "melanotan 2 dosage" and "melanotan 2 reconstitution" queries.

Cover: reconstitution with bacteriostatic water, insulin syringe technique, loading
phase (250–500 mcg daily, 2–4 weeks), maintenance phase (250–500 mcg, 2–3x/week),
storage (lyophilized powder at -20°C, reconstituted at 2–8°C, use within 30 days).

Source: Dorr 1996, Levine 1991.

### /mt-1-vs-mt-2

Comparison-intent page. High commercial value.

Compare: receptor affinity (MC1R-selective vs broad MC1R/MC3R/MC4R/MC5R), tanning
potency, erectile effect (none vs documented), appetite effect (minimal vs suppression),
regulatory status (Scenesse EU/AU approved vs not approved), half-life, administration
route, side effect profiles.

Source: Dorr 1996, Wessells 1998, afamelanotide prescribing information.

### /side-effects

Kill the top objection with honesty. List every documented effect from clinical trials.
Do not minimize. Frame mole darkening as expected pharmacology requiring monitoring.
Frame erectile response as a clinical finding, not a feature.

Dose-dependent nausea is the most common reason for discontinuation. The longest
published human exposure is months, not years. Absence of long-term harm data is
not evidence of safety.

### /cost-per-dose

Price-shopper capture. Calculator-style layout.

Transparent: list price → discount → net price → cost per dose at standard (250 mcg)
and alternative (500 mcg, 1 mg) dosing. Annualized cost at loading and maintenance
cadences. Explicit that all numbers are computed from a single config source.

### /testing-and-coa

Authority page. Explain why research peptides need third-party verification.

HPLC, mass spectrometry, peptide content, residual solvents/TFA. What a legitimate
COA contains. What to look for. Amino Club provides COAs for all products.

### /faq

Long-tail capture. 11 questions: what is MT-2, legality, administration, dosing,
side effects, UV requirement, vial longevity, peptide combinations, MT-1 vs MT-2,
importance of third-party testing, mole/freckle effects.

FAQPage schema.

### Compliance pages

/about, /disclosure, /privacy: E-E-A-T signals. Disclosure explains affiliate
relationship. Privacy states no data collection. About states editorial independence
and cites all five references.

## Design Tokens

```
ink:     #0A0908  — near-black background
sand:    #EDE4D6  — body text, headings
bronze:  #D08A3E  — CTAs, links, accents
hot:     #F3B972  — highlights, active states
```

Display: Fraunces variable (or 400/600/700 static weights), subset, self-hosted,
font-display: swap.
Body: system UI stack.
Max radius: 12px. Hairline borders. No shadows except CTA glow.
Dark editorial, generous vertical rhythm, mobile-first.
