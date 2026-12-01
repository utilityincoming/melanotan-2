import { PMIDS } from "./claims";
import { references } from "./references";

export const protocol = {
  trialDose: "The starting dose in the pilot was 0.01 mg/kg of body weight.",
  trialSchedule: "Participants received MT-II and saline on alternating weekdays over two consecutive weeks.",
  trialSource: { ...references.dorr1996, pmid: PMIDS.dorr1996 },
  practiceDose: null as string | null,
  practiceSchedule: null as string | null,
  practiceNote: "The cited pilot did not measure how often researchers use a loading dose or a maintenance schedule. Its pigmentation findings do not establish a routine schedule.",
} as const;
