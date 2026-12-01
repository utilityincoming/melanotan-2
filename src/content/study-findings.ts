import { PMIDS } from "./claims";

export const uvStudy = "Dorr and colleagues studied MT-1 with UV exposure in 2004. That study does not establish how MT-2 interacts with UV.";
export const erectionFinding = "Wessells and colleagues observed erections in 8 of 10 men with psychogenic erectile dysfunction after MT-2 in a placebo-controlled crossover trial.";
export const sideEffectRows = [
  { effect: "Nausea", notes: "Participants reported nausea more often after MT-2 than after placebo.", source: "Wessells 1998", pmid: PMIDS.wessells1998 },
  { effect: "Decreased appetite", notes: "Participants reported decreased appetite more often after MT-2 than after placebo.", source: "Wessells 1998", pmid: PMIDS.wessells1998 },
  { effect: "Stretching and yawning", notes: "These transient symptoms were reported more often after MT-2 than after placebo.", source: "Wessells 1998", pmid: PMIDS.wessells1998 },
  { effect: "Erections", notes: erectionFinding, source: "Wessells 1998", pmid: PMIDS.wessells1998 },
  { effect: "Drowsiness and fatigue", notes: "One participant experienced both symptoms at the highest dose tested in the pilot.", source: "Dorr 1996", pmid: PMIDS.dorr1996 },
];
