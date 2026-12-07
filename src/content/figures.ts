import { PRACTICE } from "./practice";

export type Figure = {
  label: string;
  value: string;
  class: "practice consensus" | "supplier documentation" | "general technique";
  source: string;
  checkedOn: string;
} & (
  | { status: "unverified"; sourceHref: null; needed: string }
  | { status: "verified" | "general technique"; sourceHref: `https://${string}`; needed: null }
);

const checkedOn = "2026-12-07";

const practice = {
  class: "practice consensus",
  source: "No public source verified for this schedule or its prevalence.",
  sourceHref: null,
  status: "unverified",
  checkedOn,
} as const;

const storage = {
  class: "supplier documentation",
  source: "Instructions for the reconstituted product still need verification.",
  sourceHref: null,
  status: "unverified",
  checkedOn,
} as const;

export const figures = {
  startDose: { ...practice, label: "Starting amount", value: PRACTICE.startDose,
    needed: "A published MT-2 use survey documenting the typical starting amount.",
  },
  titration: { ...practice, label: "Titration", value: PRACTICE.titration,
    needed: "An MT-2 study documenting the size and timing of dose increases and how tolerability was assessed.",
  },
  loading: { ...practice, label: "Loading", value: PRACTICE.loading,
    needed: "An MT-2 use survey reporting both the initial frequency and duration.",
  },
  maintenance: { ...practice, label: "Maintenance", value: PRACTICE.maintenance,
    needed: "A longitudinal MT-2 study reporting maintenance frequency and pigmentation at follow-up.",
  },
  needle: { ...practice, label: "Equipment", value: PRACTICE.needle, source: "No MT-2-specific equipment source verified.",
    needed: "Product-specific instructions identifying both needle gauge and syringe capacity.",
  },
  angle: {
    label: "Injection angle", value: PRACTICE.angle, class: "general technique",
    source: "MedlinePlus, Giving a subcutaneous injection (prescribed medicines)",
    status: "general technique", checkedOn, needed: null,
    sourceHref: "https://medlineplus.gov/ency/patientinstructions/000430.htm",
  },
  storageTemp: { ...storage, label: "Storage temperature", value: PRACTICE.storageTemp,
    needed: "A supplier label specifying the temperature range after reconstitution.",
  },
  storageLife: { ...storage, label: "Discard window", value: PRACTICE.storageLife,
    needed: "A supplier label or stability report establishing the in-use expiry for this formulation after mixing.",
  },
} satisfies Record<Exclude<keyof typeof PRACTICE, "qualifier">, Figure>;

export function verificationStatus(figure: Figure): string {
  if (figure.sourceHref) return `Source available · ${figure.class}`;
  if (figure.class === "supplier documentation") return "Product instructions unverified";
  return "Practice figure unverified";
}
