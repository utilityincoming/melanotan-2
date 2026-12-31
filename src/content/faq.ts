import { claims } from "./claim-registry";
import { protocolEvidence, uvStudy } from "./study-findings";
import { REGULATORY, regulatoryRow, PMIDS, mt2ApprovalAnchor, mt2ApprovalQuestion, mt2AgencyNotice } from "./claims";

export const sexualDesireAnchor = "mt-2-sexual-desire";

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  bullets?: string[];
  table?: { headers: string[]; rows: string[][] };
  sources?: { label: string; href: string }[];
}

const paper = (label: string, pmid: string) => ({ label, href: `https://pubmed.ncbi.nlm.nih.gov/${pmid}/` });

export const overviewFaq: FaqItem[] = [
  {
    id: "what-is-melanotan-2-mt-2",
    question: "What is Melanotan-2 (MT-2)?",
    answer: claims.structure.text,
    bullets: [claims.pilotPigment.text, claims.erections.text],
    sources: [paper("Phase I pigmentation study", PMIDS.dorr1996), paper("Erectile response trial", PMIDS.wessells1998)],
  },
  {
    id: "how-does-melanotan-2-work-in-the-body",
    question: "How does Melanotan-2 work in the body?",
    answer: [claims.receptorProfile.text, claims.mechanism.text].join(" "),
    sources: [paper("Human pigmentation pilot", PMIDS.dorr1996), paper("MT-1 and UV study", PMIDS.dorr2004)],
  },
  {
    id: "what-is-the-difference-between-melanotan-1-and-melanotan-2",
    question: "What is the difference between Melanotan-1 and Melanotan-2?",
    answer: [claims.mt1Trial.text, claims.structure.text].join(" "),
    table: {
      headers: ["Property", "Melanotan-1", "Melanotan-2"],
      rows: [
        ["Human study findings", claims.mt1Uv.text, claims.erections.text],
        ["Regulatory status", regulatoryRow.mt1, REGULATORY.mt2.status],
      ],
    },
    sources: [{ label: "Regulatory decisions and comparison", href: "/mt-1-vs-mt-2/" }],
  },
  {
    id: mt2ApprovalAnchor,
    question: mt2ApprovalQuestion,
    answer: `No. MT-2 has no U.S. marketing authorization for medical or cosmetic use. The regulatory decisions for afamelanotide concern a different drug and its indication for erythropoietic protoporphyria.`,
    sources: [mt2AgencyNotice],
  },
  {
    id: "what-are-the-documented-side-effects-and-risks-of-melanotan-2",
    question: "What are the documented side effects and risks of Melanotan-2?",
    answer: claims.trialSummary.text,
    bullets: [claims.darkening.text, claims.newMoles.text, claims.moleReferral.text, claims.melanomaSkin.text, claims.rhabdomyolysis.text, claims.renalInfarction.text, claims.priapism.text, "Single case reports cannot show how often these events happen or prove that MT-2 caused them.", claims.emergency.text],
    sources: [paper("MT-2 crossover trial", PMIDS.wessells1998), paper("Dermatology case report", PMIDS.schulze2014), paper("Melanoma case report", PMIDS.hjuler2014), paper("Muscle breakdown case report", PMIDS.nelson2012), paper("Kidney case report", PMIDS.peters2020), paper("Priapism case report", PMIDS.mallory2021), { label: "All serious case reports on this site", href: "/side-effects/#serious-events" }],
  },
];

export const faqItems: FaqItem[] = [
  ...overviewFaq,
  {
    id: sexualDesireAnchor,
    question: "Is Melanotan-2 an aphrodisiac? Does the same dose work for men and women?",
    answer: "An MT-2 study recorded erections in 8 of 10 men with psychogenic erectile dysfunction. An erection alone tells us little about desire or satisfaction. The study enrolled no women, so it cannot show whether men and women respond equally to the same dose.",
    sources: [paper("Wessells crossover trial in men", PMIDS.wessells1998)],
  },
  {
    id: "bremelanotide-hsdd",
    question: "What can someone with low sexual desire expect from bremelanotide (PT-141)?",
    answer: "Bremelanotide (Vyleesi) is a different drug from MT-2. Its U.S. indication covers premenopausal women with acquired, generalized hypoactive sexual desire disorder (HSDD). In two trials, women taking bremelanotide reported greater gains in desire and greater reductions in distress about low desire than women taking placebo. The groups showed no significant difference in the change in the number of satisfying sexual events.",
    bullets: ["If low desire is distressing, tell your clinician when it began, whether it varies with the situation and which medicines you take. These details help determine whether the treatment fits your concerns."],
    sources: [{ label: "Vyleesi prescribing information (indication and clinical studies)", href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=f1d0c1b5-2f39-4bad-a6a4-0066e3ad5dcf" }],
  },
  {
    id: "how-is-melanotan-2-administered",
    question: "How is Melanotan 2 administered?",
    answer:
      "The 1996 MT-2 pilot used subcutaneous administration. Research-market vials are often described as lyophilized powder that requires reconstitution. Product-specific diluent, volume, and appearance criteria come from the vial label. A 10 mg label mass is a starting figure for concentration arithmetic. It is not a verified content result.",
  },
  {
    id: "do-the-published-studies-establish-a-dosing-schedule-for-mt-2",
    question: "Do the published studies establish a dosing schedule for MT-2?",
    answer:
      `Published methods for the 1996 pilot are on the protocol page. ${protocolEvidence.comparison} ${protocolEvidence.limit}`,
  },
  {
    id: "does-melanotan-2-work-without-uv-exposure",
    question: "Does Melanotan 2 work without UV exposure?",
    answer:
      uvStudy,
  },
  {
    id: "how-long-does-a-vial-last",
    question: "How long does a vial last?",
    answer:
      `A vial has no established duration of use. Portion counts come from labeled-mass arithmetic on the portion page. Those figures do not establish a shelf life.`,
  },
  {
    id: "can-melanotan-2-be-used-with-other-peptides",
    question: "Can Melanotan 2 be used with other peptides?",
    answer:
      "No published human data exists on MT-2 co-administration with other research peptides. The safety profile of combination protocols is unknown.",
  },
  {
    id: "why-is-third-party-testing-important",
    question: "Why is third-party testing important?",
    answer:
      "Research peptides are not regulated as pharmaceuticals. A batch-specific certificate of analysis (COA) identifies the sample and the tests performed. Check which results the laboratory actually reports, including whether peptide content was measured separately from chromatographic purity. Without a third-party COA, the contents of a vial are unverified.",
  },
  {
    id: "does-mt-2-cause-moles-or-freckles-to-appear",
    question: "Does MT-2 cause moles or freckles to appear?",
    answer:
      "A case report describes new moles and darkening of existing moles after a single MT-2 injection. Separate reports describe melanoma after MT-2 use, often alongside sunbed use. Case reports cannot establish how often this happens or prove the cause. Have a clinician assess a new or changing mole.",
    sources: [paper("Dermatology case report", PMIDS.schulze2014), { label: "Melanoma case reports", href: "/side-effects/#serious-events" }],
  },
];
