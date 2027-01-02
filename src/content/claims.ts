import type { references } from "./references";

const approvals = [
  { region: "US", agency: "FDA", year: 2019, url: "https://www.accessdata.fda.gov/drugsatfda_docs/nda/2019/210797Orig1s000Approv.pdf" },
  { region: "EU", agency: "EMA", year: 2014, url: "https://www.ema.europa.eu/en/medicines/human/EPAR/scenesse" },
  { region: "AU", agency: "TGA", year: 2020, url: "https://www.tga.gov.au/resources/artg/327947" },
] as const;

export const REGULATORY = {
  afamelanotide: { brand: "Scenesse", indication: "EPP", approvals },
  mt2: { status: "Described by the FDA as an unapproved new drug in its US regulatory notice" },
} as const;

const { brand, indication } = REGULATORY.afamelanotide;
export const regulatoryRow = {
  aspect: "Regulatory status",
  mt1: `Approved as ${brand} (${approvals.map(a => a.region).join(", ")}) for ${indication}`,
  mt2: REGULATORY.mt2.status,
};

export const SUBJECT_COUNT: { value: number | null; verified: boolean } = {
  value: 3,
  verified: true,
};

export const PMIDS = {
  mun2023: "37569558",
  sawyer1980: "6777774",
  dorr1996: "8637402",
  schulze2014: "24334249",
  levine1991: "1658407",
  dorr2004: "15262693",
  wessells1998: "9679884",
  wessells2000: "11035391",
  mallory2021: "33460908",
  nelson2012: "23121206",
  kaski2013: "23648958",
  hjuler2014: "24355990",
  peters2020: "31953620",
  yassin2025: "40210573",
  vadner2026: "42328529",
  bonchev2026: "41752902",
  elms2026: "43060386",
} as const satisfies Record<keyof typeof references, string>;

export const mt2ApprovalAnchor = "is-melanotan-2-fda-approved";
export const mt2ApprovalQuestion = "Is Melanotan-2 FDA-approved?";
export const mt2AgencyNotice = {
  label: "FDA regulatory notice",
  href: "https://www.fda.gov/regulatory-information/electronic-reading-room/notice-opportunity-hearing-nooh-manookian-edward-8516",
};

export const analyticalValidationUrl = "https://www.fda.gov/regulatory-information/search-fda-guidance-documents/q2r2-validation-analytical-procedures";
