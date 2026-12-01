import { DOSES_PER_VIAL, DOSE_MCG } from "../config";
import { protocolEvidence, uvStudy } from "./study-findings";
import { REGULATORY, regulatoryRow } from "./claims";

export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: "What is Melanotan 2?",
    answer:
      `Melanotan 2 (MT-2) is a synthetic analogue of alpha-melanocyte-stimulating hormone (\u03b1-MSH). It binds to melanocortin receptors, primarily MC1R, stimulating melanogenesis\u2014the production of eumelanin in the skin. MT-2 was developed at the University of Arizona and studied in clinical trials throughout the 1990s and early 2000s. It is sold for research purposes only. Regulatory status: ${REGULATORY.mt2.status}.`,
  },
  {
    question: "Is Melanotan 2 legal?",
    answer:
      `MT-2 regulatory status: ${REGULATORY.mt2.status}. In the United States it is sold for research use only. It is not a scheduled substance at the federal level. Regulations vary by jurisdiction. Purchasers are responsible for understanding the laws in their location.`,
  },
  {
    question: "How is Melanotan 2 administered?",
    answer:
      "MT-2 is typically supplied as a lyophilized powder requiring reconstitution with bacteriostatic water. It is administered via subcutaneous injection. Vials commonly contain 10 mg of peptide, reconstituted to a concentration allowing for measured microgram dosing.",
  },
  {
    question: "Do the published studies establish a dosing schedule for MT-2?",
    answer:
      `${protocolEvidence.pilot} ${protocolEvidence.comparison} ${protocolEvidence.limit}`,
  },
  {
    question: "What side effects have been documented?",
    answer:
      "The MT-2 trials reported nausea, yawning, stretching, decreased appetite, erections, and fatigue. Their small samples limit estimates of frequency.",
  },
  {
    question: "Does Melanotan 2 work without UV exposure?",
    answer:
      uvStudy,
  },
  {
    question: "How long does a vial last?",
    answer:
      `The price example divides a 10 mg vial into ${DOSES_PER_VIAL} portions of ${DOSE_MCG} mcg. That calculation gives a portion count. It does not establish a duration of use or a shelf life.`,
  },
  {
    question: "Can Melanotan 2 be used with other peptides?",
    answer:
      "No published human data exists on MT-2 co-administration with other research peptides. The safety profile of combination protocols is unknown. Researchers are advised to test compounds in isolation.",
  },
  {
    question: "What is the difference between Melanotan 1 and Melanotan 2?",
    answer:
      `Melanotan 1 (afamelanotide) is an MC1R-selective agonist developed primarily for photoprotection in erythropoietic protoporphyria. MT-2 is broader-spectrum, with affinity for MC1R, MC3R, MC4R, and MC5R\u2014producing tanning, appetite effects, and the erectile response absent from MT-1. Afamelanotide: ${regulatoryRow.mt1}. MT-2: ${REGULATORY.mt2.status}.`,
  },
  {
    question: "Why is third-party testing important?",
    answer:
      "Research peptides are not regulated as pharmaceuticals. A batch-specific certificate of analysis (COA) identifies the sample and the tests performed. Check which results the laboratory actually reports, including whether peptide content was measured separately from chromatographic purity. Without a third-party COA, the contents of a vial are unverified.",
  },
  {
    question: "Does MT-2 cause moles or freckles to appear?",
    answer:
      "The cited MT-2 studies do not establish how often new moles appear. Have a clinician assess a new or changing mole.",
  },
];
