import { z } from "astro/zod";
import { PMIDS, analyticalValidationUrl } from "./claims.ts";

const phrase = z.string().trim().min(1);
const core = z.object({
  id: phrase,
  text: phrase,
  class: z.enum(["trial finding", "case report", "secondary source", "general technique", "practice consensus"]),
  source: phrase,
  checkedOn: z.iso.date().refine(date => date <= new Date().toISOString().slice(0, 10), "Review date is in the future"),
  figureLabel: phrase.optional(),
});
const href = z.url({ protocol: /^https$/ });
export const claimSchema = z.discriminatedUnion("status", [
  core.extend({ status: z.literal("verified"), sourceHref: href }),
  core.extend({ status: z.literal("secondary"), sourceHref: href }),
  core.extend({ status: z.literal("unverified"), sourceHref: href.nullable(), needed: phrase }),
]);
export type Claim = z.infer<typeof claimSchema>;
type Entry = Omit<Claim, "id" | "checkedOn"> & { needed?: string };

function study(key: keyof typeof PMIDS, source: string, text: string, kind: Claim["class"] = "trial finding"): Entry {
  return { text, class: kind, source, sourceHref: `https://pubmed.ncbi.nlm.nih.gov/${PMIDS[key]}/`, status: "verified" };
}
function secondary(source: string, sourceHref: string, text: string): Entry {
  return { text, source, sourceHref, status: "secondary", class: "secondary source" };
}
function missing(text: string, needed: string, figureLabel?: string): Entry {
  return { text, needed, figureLabel, source: "No applicable public source verified.", sourceHref: null, status: "unverified", class: "practice consensus" };
}
const pilot = (text: string) => study("dorr1996", "Dorr et al., 1996", text);
const crossover = (text: string) => study("wessells1998", "Wessells et al., 1998", text);
const caseReport = (text: string) => study("schulze2014", "Schulze et al., 2014", text, "case report");

const entries = {
  startDose: missing("250 mcg", "An MT-2 use survey documenting starting amounts.", "Starting amount"),
  titration: missing("Hold 250 mcg for 3–5 days, then step to 500 mcg if tolerated", "Longitudinal schedules documenting both amounts, the interval and the tolerability criterion.", "Titration"),
  loading: missing("Daily, 2–4 weeks", "Independent observations of active-drug frequency and duration.", "Loading"),
  maintenance: missing("2–3× per week", "Independent follow-up schedules for MT-2.", "Maintenance"),
  needle: missing("29–31G insulin syringe, 0.5–1 mL", "Product-specific instructions specifying gauge and syringe capacity.", "Equipment"),
  angle: { ...secondary("MedlinePlus, Subcutaneous (SQ) injections", "https://medlineplus.gov/ency/patientinstructions/000430.htm", "90° or 45° when there is little fatty tissue"), class: "general technique", figureLabel: "Injection angle" },
  storageTemp: missing("2–8 °C", "A formulation-specific label or validated post-mixing stability data.", "Storage temperature"),
  storageLife: missing("Discard 30 days after mixing", "A supplier in-use expiry covering the formulation, diluent and container.", "Shelf life"),
  structure: pilot("MT-2 is a synthetic, lactam-bridged cyclic heptapeptide analogue of α-MSH."),
  pilotDesign: pilot("Three male volunteers participated in the placebo-controlled MT-2 pilot. The starting dose was 0.01 mg/kg of body weight. Participants received MT-II and saline on alternating weekdays over two consecutive weeks."),
  pilotPigment: pilot("2 of the 3 volunteers showed increased pigmentation one week after MT-2 dosing ended."),
  pilotNausea: pilot("In the 2-week pilot, volunteers reported nausea. The abstract gives no day of onset."),
  onset: pilot("The pilot reported pigmentation 1 week after dosing ended. It gives no day-by-day sequence of freckle or skin changes."),
  duration: pilot("The abstract reports the assessment at week 3. It gives no duration for the colour change."),
  scheduleLimit: pilot("The cited pilot did not measure how often researchers use a loading dose or a maintenance schedule. Its pigmentation findings do not establish a routine schedule."),
  fatigue: pilot("One participant experienced both drowsiness and fatigue at the highest dose tested in the pilot."),
  flushing: pilot("The MT-2 pilot abstract describes increased facial pigmentation at follow-up. It gives no separate account of facial flushing."),
  erections: crossover("Wessells and colleagues observed erections in 8 of 10 men with psychogenic erectile dysfunction after MT-2 in a placebo-controlled crossover trial."),
  nausea: crossover("Participants reported nausea more often after MT-2 than after placebo."),
  appetite: crossover("Participants reported decreased appetite more often after MT-2 than after placebo."),
  yawning: crossover("Stretching and yawning were reported more often after MT-2 than after placebo."),
  trialSummary: crossover("In a crossover trial of 10 men, participants reported nausea, reduced appetite, stretching and yawning more often after MT-2 than after placebo."),
  monitoring: crossover("The crossover trial monitored erections in men with psychogenic erectile dysfunction for six hours."),
  darkening: caseReport("A case report describes pre-existing moles becoming darker after MT-II exposure."),
  newMoles: caseReport("The same case report describes newly appearing moles. Its findings cannot establish how often these changes occur."),
  moleReferral: secondary("American Academy of Dermatology", "https://www.aad.org/public/diseases/skin-cancer/abcdes-melanoma", "Have a clinician assess any new or changing mole, including a change in colour, shape or border."),
  emergency: secondary("Mayo Clinic, Priapism", "https://www.mayoclinic.org/diseases-conditions/priapism/symptoms-causes/syc-20352005", "Seek emergency care for an erection lasting four hours or longer."),
  mt1Trial: study("levine1991", "Levine et al., 1991", "In a trial of 28 men, skin darkened in participants who received NDP-α-MSH (MT-1). The placebo group showed no darkening."),
  mt1Uv: study("dorr2004", "Dorr et al., 2004", "In the sunlight study, tanning on the back lasted at least three weeks longer in the MT-1 group than in the sunlight-only group."),
  uvLimit: study("dorr2004", "Dorr et al., 2004", "Dorr and colleagues studied MT-1 with UV exposure in 2004. That study does not establish how MT-2 interacts with UV."),
  mechanism: secondary("Melanocortin 1 Receptor: Pharmacological and Therapeutic Aspects", `https://pubmed.ncbi.nlm.nih.gov/${PMIDS.mun2023}/`, "MC1R signaling in pigment-producing cells contributes to skin pigmentation."),
  receptorProfile: secondary("Wessells et al., 2000", `https://pubmed.ncbi.nlm.nih.gov/${PMIDS.wessells2000}/`, "MT-2 acts at multiple melanocortin receptors."),
  procedure: missing("Product-specific instructions for adding diluent, mixing and assessing appearance have not been verified.", "Supplier instructions for preparation, acceptable appearance and rejection criteria."),
  lotMatch: secondary("ICH Q2(R2), Validation of Analytical Procedures", analyticalValidationUrl, "Read each result against the analytical procedure and its intended purpose."),
  followUpLimit: pilot("The pilot reports short-term observations. It cannot quantify long-term safety or the frequency of mole changes."),
  purityReport: missing("Look for the chromatogram and the reported peak-area percentage. The result depends on the analytical method.", "A lot-specific HPLC report with the method and chromatogram."),
  massReport: missing("Compare the observed mass with the expected value and ion form on the report.", "A lot-specific mass spectrum and the identity acceptance criteria."),
  contentReport: missing("Look for a separate measurement of peptide content per vial. Peak-area purity alone does not establish the amount.", "A lot-specific quantitative content assay."),
  solvents: missing("The solvent specification for this product has not been verified.", "A process-specific solvent list and release specification."),
} satisfies Record<string, Entry>;

export type ClaimId = keyof typeof entries;
export const claims = Object.fromEntries(Object.entries(entries).map(([id, entry]) =>
  [id, claimSchema.parse({ ...entry, id, checkedOn: "2026-12-07" })]
)) as Record<ClaimId, Claim>;
export const figureIds = (Object.keys(entries) as ClaimId[]).filter(id => claims[id].figureLabel);
