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
    question: "What dose is typical in research protocols?",
    answer:
      "Published protocols describe loading phases of 250\u2013500 mcg daily, followed by maintenance dosing of 250\u2013500 mcg 2\u20133 times per week. These figures come from Dorr 1996 and Levine 1991. Individual protocols vary.",
  },
  {
    question: "What side effects have been documented?",
    answer:
      "Clinical trials report facial flushing, nausea (dose-dependent and typically transient), appetite suppression, spontaneous erections in male subjects, yawning and stretching episodes, and darkening of existing nevi (moles). New or changing nevi were observed in a minority of subjects. UV exposure without adequate protection is contraindicated.",
  },
  {
    question: "Does Melanotan 2 work without UV exposure?",
    answer:
      "Dorr 2004 demonstrated that MT-2-induced tanning is significantly amplified by UV exposure. While some melanogenesis occurs without UV, the effect is substantially weaker. MT-2 does not eliminate the need for UV protection.",
  },
  {
    question: "How long does a vial last?",
    answer:
      "A 10 mg vial reconstituted to a typical concentration yields approximately 40 doses at 250 mcg each. At a loading-phase cadence of daily administration, one vial lasts roughly 5\u20136 weeks. Maintenance use extends this significantly. Lyophilized powder stored at -20\u00b0C is stable; reconstituted peptide should be refrigerated and used within 30 days.",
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
      "Existing nevi commonly darken during MT-2 research protocols. New or changing nevi have been documented in clinical trials and represent a reason to discontinue use and seek dermatological evaluation. This effect is a known risk and should not be minimized.",
  },
];
