import { PMIDS } from "./claims";

export const uvStudy = "Dorr and colleagues studied MT-1 with UV exposure in 2004. That study does not establish how MT-2 interacts with UV.";
export const erectionFinding = "Wessells and colleagues observed erections in 8 of 10 men with psychogenic erectile dysfunction after MT-2 in a placebo-controlled crossover trial.";
export const sideEffectRows = [
  { effect: "Facial flushing", notes: "The pilot abstract reports increased facial pigmentation at follow-up. It does not describe an episode of facial flushing.", source: "Dorr 1996", pmid: PMIDS.dorr1996 },
  { effect: "Darkening of existing naevi (moles)", notes: "A case report describes pre-existing moles becoming darker after MT-II exposure.", source: "Schulze 2014", pmid: PMIDS.schulze2014 },
  { effect: "New or changing naevi", notes: "The same case report describes newly appearing moles. Their frequency was not quantified in the cited trials.", source: "Schulze 2014", pmid: PMIDS.schulze2014 },
  { effect: "Nausea", notes: "Participants reported nausea more often after MT-2 than after placebo.", source: "Wessells 1998", pmid: PMIDS.wessells1998 },
  { effect: "Decreased appetite", notes: "Participants reported decreased appetite more often after MT-2 than after placebo.", source: "Wessells 1998", pmid: PMIDS.wessells1998 },
  { effect: "Stretching and yawning", notes: "These transient symptoms were reported more often after MT-2 than after placebo.", source: "Wessells 1998", pmid: PMIDS.wessells1998 },
  { effect: "Erections", notes: erectionFinding, source: "Wessells 1998", pmid: PMIDS.wessells1998 },
  { effect: "Drowsiness and fatigue", notes: "One participant experienced both symptoms at the highest dose tested in the pilot.", source: "Dorr 1996", pmid: PMIDS.dorr1996 },
];

export const protocolEvidence = {
  pilot: "Dorr and colleagues studied MT-2 in a short, placebo-controlled pilot. They calculated doses by body weight and alternated MT-2 with saline.",
  comparison: "Levine and colleagues studied a different peptide, MT-1 (NDP-α-MSH), in 28 men.",
  limit: "Neither paper establishes a loading or maintenance schedule for MT-2.",
} as const;
