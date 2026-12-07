import { PRACTICE } from "./practice";

export type Figure = {
  label: string;
  value: string;
  class: "practice consensus" | "supplier documentation" | "general technique";
  source: string;
  sourceHref: string | null;
};

const practice = {
  class: "practice consensus",
  source: "No public source verified for this schedule or its prevalence.",
  sourceHref: null,
} as const;

const storage = {
  class: "supplier documentation",
  source: "Instructions for the reconstituted product still need verification.",
  sourceHref: null,
} as const;

export const figures = {
  startDose: { ...practice, label: "Starting amount", value: PRACTICE.startDose },
  titration: { ...practice, label: "Titration", value: PRACTICE.titration },
  loading: { ...practice, label: "Loading", value: PRACTICE.loading },
  maintenance: { ...practice, label: "Maintenance", value: PRACTICE.maintenance },
  needle: { ...practice, label: "Equipment", value: PRACTICE.needle, source: "No MT-2-specific equipment source verified." },
  angle: {
    label: "Injection angle", value: PRACTICE.angle, class: "general technique",
    source: "MedlinePlus, Giving a subcutaneous injection (prescribed medicines)",
    sourceHref: "https://medlineplus.gov/ency/patientinstructions/000430.htm",
  },
  storageTemp: { ...storage, label: "Storage temperature", value: PRACTICE.storageTemp },
  storageLife: { ...storage, label: "Discard window", value: PRACTICE.storageLife },
} satisfies Record<Exclude<keyof typeof PRACTICE, "qualifier">, Figure>;

export function verificationStatus(figure: Figure): string {
  if (figure.sourceHref) return `Source available · ${figure.class}`;
  if (figure.class === "supplier documentation") return "Product instructions unverified";
  return "Practice figure unverified";
}
