import { DOSES_PER_VIAL, DOSE_MCG } from "../config";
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
    answer: "Melanotan-2 is a synthetic cyclic heptapeptide modeled on alpha-melanocyte-stimulating hormone (alpha-MSH). Researchers studied it in humans for its effects on pigmentation and erectile response.",
    bullets: ["Structure: seven amino acids with a lactam ring.", "Receptor targets include MC1R, MC3R, MC4R and MC5R."],
    sources: [paper("Phase I pigmentation study", PMIDS.dorr1996), paper("Erectile response trial", PMIDS.wessells1998)],
  },
  {
    id: "how-does-melanotan-2-work-in-the-body",
    question: "How does Melanotan-2 work in the body?",
    answer: "MT-2 activates melanocortin receptors. In pigment-producing skin cells, MC1R signaling increases cyclic AMP and stimulates production of eumelanin, a dark pigment. The cited study of UV exposure used MT-1, so it cannot quantify the effect of UV on MT-2.",
    sources: [paper("Human pigmentation pilot", PMIDS.dorr1996), paper("MT-1 and UV study", PMIDS.dorr2004)],
  },
  {
    id: "what-is-the-difference-between-melanotan-1-and-melanotan-2",
    question: "What is the difference between Melanotan-1 and Melanotan-2?",
    answer: "Melanotan-1 (afamelanotide) is a linear peptide studied for photoprotection. Melanotan-2 is a shorter cyclic peptide that activates several melanocortin receptors. Human MT-2 studies examined pigmentation and erectile response.",
    table: {
      headers: ["Property", "Melanotan-1", "Melanotan-2"],
      rows: [
        ["Structure", "Linear, 13 amino acids", "Cyclic, 7 amino acids"],
        ["Receptor activity", "Primarily MC1R", "MC1R, MC3R, MC4R and MC5R"],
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
    answer: "Small trials reported nausea, reduced appetite, fatigue, yawning and erections. Separate case reports describe serious events after exposure. These reports cannot establish how often an event occurs or quantify long-term risk.",
    bullets: ["Skin changes: a case report describes new moles and darkening of existing moles. Have a clinician assess a new or changing mole.", "Emergency symptoms: seek emergency care for an erection lasting four hours or longer."],
    sources: [paper("MT-2 crossover trial", PMIDS.wessells1998), paper("Dermatology case report", PMIDS.schulze2014), { label: "Priapism case report", href: "https://pubmed.ncbi.nlm.nih.gov/33460908/" }],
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
      "MT-2 is typically supplied as a lyophilized powder requiring reconstitution with bacteriostatic water. It is administered via subcutaneous injection. Vials commonly contain 10 mg of peptide, reconstituted to a concentration allowing for measured microgram dosing.",
  },
  {
    id: "do-the-published-studies-establish-a-dosing-schedule-for-mt-2",
    question: "Do the published studies establish a dosing schedule for MT-2?",
    answer:
      `${protocolEvidence.pilot} ${protocolEvidence.comparison} ${protocolEvidence.limit}`,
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
      `No duration of use is established for a vial. The price example divides a 10 mg vial into ${DOSES_PER_VIAL} portions of ${DOSE_MCG} mcg. That calculation gives a portion count. It does not establish a duration of use or a shelf life.`,
  },
  {
    id: "can-melanotan-2-be-used-with-other-peptides",
    question: "Can Melanotan 2 be used with other peptides?",
    answer:
      "No published human data exists on MT-2 co-administration with other research peptides. The safety profile of combination protocols is unknown. Researchers are advised to test compounds in isolation.",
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
      "A case report describes new moles and darkening of existing moles after a single MT-2 injection. A case report cannot establish how often this happens. Have a clinician assess a new or changing mole.",
    sources: [paper("Dermatology case report", PMIDS.schulze2014)],
  },
];
