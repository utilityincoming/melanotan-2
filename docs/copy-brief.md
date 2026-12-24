# Copy Brief: melanotan-2.com

## Audience

Dedicated researchers who need identity, methods, measured findings, and explicit limits.

## Voice

Dry, specific, lab-notebook. Short sentences. Admit downsides early. Never use:
- "revolutionary"
- "game-changer"
- "clinically proven"
- emoji
- exclamation marks
- marketing superlatives
- consumer choice language ("what that means for you", "the crowd is not wrong")
- lifestyle outcome language ("this is the part people photograph")

Prefatory framing on every page: "Research Use Only. Melanotan 2 is not FDA approved,
not a medicine, and not medical advice."

## Guidelines

1. Every factual claim cites a published reference (Dorr 1996, Levine 1991, Dorr 2004,
   Wessells 1998, Wessells 2000) or a named regulator decision.
2. Keep trial findings, case reports, secondary sources, general technique, and
   unverified practice in separate classes. A populated practice figure is not a verified result.
3. Display the qualifier "common practice, not established by the cited trial" with each
   practice figure.
4. Concentration and portion figures are arithmetic. They are not a duration of use,
   a shelf life, or a dosing recommendation.
5. Price figures, if shown, come from `src/config.ts`, use the shared money helpers, and
   are labeled as arithmetic examples. Do not invent a current supplier quote or an
   unnamed discount.
6. Admit limitations before the reader asks. Record missing evidence explicitly.
7. No supplier checkout, affiliate destination, catalog price list, or buy CTA.

## Page Copy

### / (Home)

Hero: identity, regulatory status, and the 1996 pilot finding. Research use only.
LOT PENDING remains visible when the batch lot is null.

Sections (in order): RUO bar → nav → hero → trust bar → evidence classes →
mechanism → trial-window notes → portion arithmetic → research timeline →
study methods → reported findings → MT-1 vs MT-2 → batch reports → limitations → FAQ.

### /protocol

Lead with published pilot methods. Then concentration arithmetic labeled as a
calculation. Practice figures stay in the typed registry, marked unverified, with
the missing source named on `/figures/`. Storage and shelf life require
formulation-specific evidence.

### /mt-1-vs-mt-2

Compare structure, receptors, human studies, and authorization. Keep MT-1 and MT-2
papers separate. Do not use market-share estimates, price comparisons, or a
recommended peptide.

### /side-effects

List documented effects from clinical trials and case reports. Keep denominators
nearby. A case report cannot estimate frequency. Emergency guidance stays visible.

### /cost-per-dose

Portion and concentration arithmetic for a 10 mg vial. Any currency figure is an
example from config, not a checkout offer. Monthly examples are calculations, not
a use schedule.

### /testing-and-coa

Match lot to report. Distinguish HPLC purity, mass identity, and peptide content.
A report for a different lot cannot establish the contents of this vial.

### /faq

Answer identity, mechanism, regulation, trial limits, UV evidence, co-administration,
batch testing, and mole observations. Product-format and portion questions stay
labeled as arithmetic or unverified supply notes.

### Compliance pages

/about, /disclosure, /privacy: editorial independence, no current affiliate program,
and the study references.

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
