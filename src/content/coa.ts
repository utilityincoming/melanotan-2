export const COA_PLACEHOLDERS = {
  lot: {
    label: "Lot ID",
    instruction: "Match this field to the lot on the vial.",
  },
  purity: {
    label: "HPLC purity",
    instruction: "Look for the purity result and its chromatogram.",
  },
  mass: {
    label: "Mass spectrometry",
    instruction: "Find the reported mass and the accompanying spectrum.",
  },
  content: {
    label: "Peptide content",
    instruction: "Look for a separate content result for the material in the vial.",
  },
} as const;
