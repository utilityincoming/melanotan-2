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
} satisfies Record<string, Reference>;

export function cite(...keys: (keyof typeof references)[]): Reference[] {
  return keys.map((k) => {
    const ref = references[k];
    if (!ref) throw new Error(`Unknown reference key: ${k}`);
    return ref;
  });
}
