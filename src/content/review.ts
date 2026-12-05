import { PMIDS } from "./claims";

const pubmed = (pmid: string) => `https://pubmed.ncbi.nlm.nih.gov/${pmid}/`;

/** Evidence classes used on the homepage review. Dates are publication years of the cited papers. */
export const evidenceTiers = [
  {
    kind: "Case report",
    shows: "A single documented observation after exposure.",
    limits: "Cannot estimate how often the event occurs.",
    example: "Schulze et al., 2014",
    href: pubmed(PMIDS.schulze2014),
  },
  {
    kind: "Small human trial",
    shows: "Effects measured in a defined group, sometimes against placebo.",
    limits: "Cannot establish long-term safety or a typical cosmetic result.",
    example: "Dorr et al., 1996; Wessells et al., 1998",
    href: pubmed(PMIDS.dorr1996),
  },
  {
    kind: "Study of a different peptide",
    shows: "What researchers measured for MT-1 (NDP-α-MSH or afamelanotide).",
    limits: "Does not establish how MT-2 behaves, including with UV.",
    example: "Levine et al., 1991; Dorr et al., 2004",
    href: pubmed(PMIDS.dorr2004),
  },
  {
    kind: "Batch report",
    shows: "Assays on the sample the laboratory received for that lot.",
    limits: "Does not establish identity of an untested vial or safety for human use.",
    example: "Lot-matched COA, when one is published",
    href: "/testing-and-coa/",
  },
] as const;

export const claimChecks = [
  { check: "Compound", ask: "Does the sentence name MT-2, or a different peptide?" },
  { check: "Population", ask: "Who was studied, and how many people?" },
  { check: "Endpoint", ask: "What was measured, and on which day?" },
  { check: "Comparator", ask: "Was there placebo, saline, or no control?" },
  { check: "Sentence class", ask: "Is this a trial finding, a case report, a lab result, or a practice note?" },
] as const;
