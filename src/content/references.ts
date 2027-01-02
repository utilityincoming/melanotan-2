export interface Reference {
  key: string;
  citation: string;
}

export const references = {
  mun2023: {
    key: "mun2023",
    citation: 'Mun Y, Kim W, Shin D. "Melanocortin 1 Receptor (MC1R): Pharmacological and Therapeutic Aspects." Int J Mol Sci. 2023;24(15):12152.',
  },
  sawyer1980: {
    key: "sawyer1980",
    citation: 'Sawyer TK, Sanfilippo PJ, Hruby VJ, et al. "4-Norleucine, 7-D-phenylalanine-alpha-melanocyte-stimulating hormone: a highly potent alpha-melanotropin with ultralong biological activity." Proc Natl Acad Sci USA. 1980.',
  },
  dorr1996: {
    key: "dorr1996",
    citation:
      'Dorr RT, Lines R, Levine N, et al. "Evaluation of melanotan-II, a superpotent cyclic melanotropic peptide in a pilot phase-I clinical study." Life Sci. 1996;58(20):1777-1784.',
  },
  schulze2014: {
    key: "schulze2014",
    citation: 'Schulze F, Erdmann H, Hardkop LH, et al. "Eruptive naevi and darkening of pre-existing naevi 24 h after a single mono-dose injection of melanotan II." 2014.',
  },
  levine1991: {
    key: "levine1991",
    citation:
      'Levine N, Sheftel SN, Eytan T, et al. "Induction of skin tanning by subcutaneous administration of a potent synthetic melanotropin." JAMA. 1991;266(19):2730-2736.',
  },
  dorr2004: {
    key: "dorr2004",
    citation:
      'Dorr RT, Ertl G, Levine N, et al. "Effects of a superpotent melanotropic peptide in combination with solar UV radiation on tanning of the skin in human volunteers." Arch Dermatol. 2004;140(7):827-835.',
  },
  wessells1998: {
    key: "wessells1998",
    citation:
      'Wessells H, Fuciarelli K, Hansen J, et al. "Synthetic melanotropic peptide initiates erections in men with psychogenic erectile dysfunction: double-blind, placebo controlled crossover study." J Urol. 1998;160(2):389-393.',
  },
  wessells2000: {
    key: "wessells2000",
    citation:
      'Wessells H, Levine N, Hadley ME, et al. "Melanocortin receptor agonists, penile erection, and sexual motivation: human studies with Melanotan II." Int J Impot Res. 2000;12 Suppl 4:S74-S79.',
  },
  mallory2021: {
    key: "mallory2021",
    citation: 'Mallory CW, Lopategui DM, Cordon BH. "Melanotan Tanning Injection: A Rare Cause of Priapism." Sex Med. 2021;9(1):100298.',
  },
  nelson2012: {
    key: "nelson2012",
    citation: 'Nelson ME, Bryant SM, Aks SE. "Melanotan II injection resulting in systemic toxicity and rhabdomyolysis." Clin Toxicol (Phila). 2012;50(10):1169-1173.',
  },
  kaski2013: {
    key: "kaski2013",
    citation: 'Kaski D, Stafford N, Mehta A, et al. "Melanotan and the posterior reversible encephalopathy syndrome." Ann Intern Med. 2013;158(9):707-708.',
  },
  hjuler2014: {
    key: "hjuler2014",
    citation: 'Hjuler KF, Lorentzen HF. "Melanoma associated with the use of melanotan-II." Dermatology. 2014;228(1):34-36.',
  },
  peters2020: {
    key: "peters2020",
    citation: 'Peters B, Hadimeri H, Wahlberg R, Afghahi H. "Melanotan II: a possible cause of renal infarction: review of the literature and case report." CEN Case Rep. 2020;9(2):159-161.',
  },
  yassin2025: {
    key: "yassin2025",
    citation: 'Yassin Alsabbagh A, Bhujel N, Singh RP. "Melanotan II nasal spray: a possible risk factor for oral mucosal malignant melanoma?" Int J Oral Maxillofac Surg. 2025;54(9):806-808.',
  },
  vadner2026: {
    key: "vadner2026",
    citation: 'Vadner DJ, Smith S. "Five primary melanomas in situ in a patient with recent tanning bed use, melanotan exposure, and anabolic hormone use." JAAD Case Rep. 2026;73:111-114.',
  },
  bonchev2026: {
    key: "bonchev2026",
    citation: 'Bonchev A. "Changes in Oral Mucosa Associated with Melanotan II Injections: A Case Report." Life (Basel). 2026;16(2):265.',
  },
  elms2026: {
    key: "elms2026",
    citation: 'Elms AM, Vaja S, Globerson J, Liggett J. "The dangers of social media misinformation: A case report on the risks of Melanotan II." JAAD Case Rep. 2026;78:139-141.',
  },
} satisfies Record<string, Reference>;

export function cite(...keys: (keyof typeof references)[]): Reference[] {
  return keys.map((k) => {
    const ref = references[k];
    if (!ref) throw new Error(`Unknown reference key: ${k}`);
    return ref;
  });
}
