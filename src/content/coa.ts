export const COA_PLACEHOLDERS = {
  lot: {
    label: "Lot ID",
    hint: "Match this field to the lot on the vial.",
    sample: "batch identifier",
  },
  purity: {
    label: "HPLC purity",
    hint: "Look for the purity result and its chromatogram.",
    sample: "purity result",
  },
  mass: {
    label: "Mass spectrometry",
    hint: "Find the reported mass and the accompanying spectrum.",
    sample: "observed mass",
  },
  content: {
    label: "Peptide content",
    hint: "Look for a separate content result for the material in the vial.",
    sample: "content result",
  },
} as const;
